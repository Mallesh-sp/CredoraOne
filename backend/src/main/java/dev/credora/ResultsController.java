package dev.credora;

import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.http.*;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.sql.ResultSet;
import java.sql.SQLException;

import java.util.*;

@RestController
@RequestMapping(value="/api", headers="X-Credora=1", produces=MediaType.APPLICATION_JSON_VALUE)
public class ResultsController {
    private final JdbcTemplate db;
    private final ObjectMapper json;
    private final String[][][] keyBank;
    private static final List<String> SUBJECTS = List.of("Java","Python","React","SQL","JavaScript",
        "Spring Boot","Docker","C","C++","C#","Go","Rust","PHP","Kotlin","Swift","TypeScript",
        "HTML","CSS","Node.js","Git","Data structures","DBMS","Operating systems","Networks");
    private static final List<String> ROLES = List.of("Java backend","Frontend","Full stack","Data analyst");
    private static final List<String> MOCKS = List.of("Backend interview","Frontend interview",
        "Campus placement","Mistake review");

    public ResultsController(JdbcTemplate db, ObjectMapper json) throws java.io.IOException {
        try(var stream=getClass().getResourceAsStream("/assessment-key.json")) {
            keyBank=json.readValue(stream,String[][][].class);
        }
        if(keyBank.length!=SUBJECTS.size() || Arrays.stream(keyBank).anyMatch(row->row.length!=45))
            throw new IllegalStateException("Every subject requires 45 questions");
        this.db = db;
        this.json = json;

    }

    public record Profile(long id, String email, String accountRole, String name, String role, String company,
                          boolean discoverable, List<Integer> bookmarks, List<Integer> shortlist) {}
    public record Edit(String name,String role,String company,boolean discoverable,
                       List<Integer> bookmarks,List<Integer> shortlist) {}
    public record Attempt(UUID attemptId, String kind, Integer topic, String title, List<Boolean> answers, List<String> responses) {}
    public record Result(long id, String attemptId, String kind, int topic, String title,
                         int score, int total, List<Boolean> answers, long completedAt) {}

    @ModelAttribute
    public void noCache(HttpServletResponse res) {
        res.setHeader("Cache-Control", "no-store");
    }

    private static void require(boolean valid) {
        if(!valid) throw new ResponseStatusException(HttpStatus.BAD_REQUEST);
    }

    private <T> List<T> decode(String text, Class<T[]> type) throws SQLException {
        try { return Arrays.asList(json.readValue(text,type)); }
        catch(java.io.IOException e) { throw new SQLException("Invalid stored JSON",e); }
    }

    private Profile profile(long id) {
        return db.queryForObject("SELECT u.*,a.* FROM users u JOIN accounts a ON a.user_id=u.id WHERE u.id=?", (rs,n)->new Profile(
            id,rs.getString("email"),rs.getString("account_role"),
            rs.getString("display_name"),rs.getString("career_goal"),rs.getString("company"),
            rs.getBoolean("discoverable"),
            decode(rs.getString("bookmarks"),Integer[].class),
            decode(rs.getString("shortlist"),Integer[].class)),id);
    }

    @GetMapping("/profile")
    public Profile current(@AuthenticationPrincipal Jwt jwt) {
        return profile(Long.parseLong(jwt.getSubject()));
    }

    private boolean indices(List<Integer> values,int limit) {
        return values!=null && values.size()<=limit && new HashSet<>(values).size()==values.size()
            && values.stream().allMatch(v->v!=null && v>=0 && v<limit);
    }

    @PutMapping("/profile")
    @Transactional
    public Profile edit(@AuthenticationPrincipal Jwt jwt,@RequestBody Edit p) {
        long id=Long.parseLong(jwt.getSubject());
        require(p.name()!=null && !p.name().isBlank() && p.name().length()<=35 &&
            p.role()!=null && ROLES.contains(p.role()) && indices(p.bookmarks(),24) && indices(p.shortlist(),4));
        boolean student="STUDENT".equals(jwt.getClaimAsString("role"));
        require(p.company()!=null && p.company().length()<=100 && (student || !p.discoverable()));
        db.update("UPDATE accounts SET company=?,discoverable=? WHERE user_id=?",
            student?"":p.company().strip(),p.discoverable(),id);
        db.update("UPDATE users SET display_name=?,career_goal=?,bookmarks=?,shortlist=? WHERE id=?",
            p.name().strip(),p.role(),p.bookmarks().toString(),p.shortlist().toString(),id);
        return profile(id);
    }

    private Result row(ResultSet rs,int n) throws SQLException {
        return new Result(rs.getLong("id"),rs.getString("attempt_id"),"graded".equals(rs.getString("kind"))?"assessment":rs.getString("kind"),
            rs.getInt("topic"),rs.getString("title"),rs.getInt("score"),rs.getInt("total"),
            decode(rs.getString("answers"),Boolean[].class),rs.getTimestamp("completed_at").getTime());
    }

    @GetMapping("/results")
    public List<Result> list(@AuthenticationPrincipal Jwt jwt) {
        return db.query("SELECT * FROM assessment_results WHERE user_id=? ORDER BY id DESC",
            this::row,Long.parseLong(jwt.getSubject()));
    }

    @PostMapping("/results")
    @Transactional
    public Result save(@AuthenticationPrincipal Jwt jwt,@RequestBody Attempt a) {
        long id=Long.parseLong(jwt.getSubject());
        boolean graded="assessment".equals(a.kind());
        if(graded) {
            require(a.answers()==null && a.topic()!=null && a.topic()>=0 && a.topic()<keyBank.length
                && a.responses()!=null && a.responses().size()==15 && a.title()!=null && a.attemptId()!=null);
            List<Boolean> checked=new ArrayList<>();
            int stage=List.of("Beginner","Intermediate","Advanced").indexOf(a.title());
            require(stage>=0);
            int offset=stage*15;
            for(int i=0;i<15;i++) {
                String value=a.responses().get(i);
                require(value!=null && value.length()<=256);
                String[] options=keyBank[a.topic()][offset+i];
                require(!value.isBlank() && (options.length==1 || Arrays.asList(options).contains(value)));
                String correct=options[0];
                checked.add(a.topic()==3 || a.topic()==21 ? correct.equalsIgnoreCase(value.strip()) :
                    correct.equals(value.strip()));
            }
            // Serialize level completions per learner. A retry replaces only that level.
            db.queryForObject("SELECT id FROM users WHERE id=? FOR UPDATE",Long.class,id);
            var replay=db.query("SELECT * FROM assessment_results WHERE user_id=? AND attempt_id=?",
                this::row,id,a.attemptId().toString());
            if(!replay.isEmpty()){
                Result prev=replay.get(0);
                if(!prev.kind().equals("assessment") || prev.topic()!=a.topic() ||
                   prev.total()<offset+15 || !prev.answers().subList(offset,offset+15).equals(checked))
                    throw new ResponseStatusException(HttpStatus.CONFLICT);
                return prev;
            }
            var latest=db.query("""
                SELECT * FROM assessment_results WHERE user_id=? AND topic=? AND kind='graded'
                AND total IN (15,30,45) ORDER BY id DESC LIMIT 1
                """,this::row,id,a.topic());
            List<Boolean> cumulative=new ArrayList<>();
            if(!latest.isEmpty()) cumulative.addAll(latest.get(0).answers());
            if(cumulative.size()<offset) throw new ResponseStatusException(HttpStatus.CONFLICT);
            if(cumulative.size()==offset) cumulative.addAll(checked);
            else Collections.copy(cumulative.subList(offset,offset+15),checked);
            a=new Attempt(a.attemptId(),"assessment",a.topic(),null,cumulative,null);
        } else require(a.responses()==null);
        require(a.attemptId()!=null && a.kind()!=null && a.topic()!=null && a.answers()!=null &&
            a.answers().size()<=1080 && !a.answers().contains(null));
        int topic=a.topic(), total=a.answers().size();
        String title;
        switch(a.kind()) {
            case "assessment" -> {
                require(topic>=0 && topic<SUBJECTS.size() && graded && (total==15 || total==30 || total==45));
                title=SUBJECTS.get(topic);
            }
            case "mock" -> {
                require(topic==0 && a.title()!=null && MOCKS.contains(a.title()) &&
                    ("Mistake review".equals(a.title()) ? total>0 : total==12));
                title=a.title();
            }
            case "sql" -> {
                require(topic>=0 && topic<6 && a.answers().equals(List.of(true,true)));
                title="SQL challenge "+(topic+1);
            }
            case "viva" -> {
                require(topic==0 && total==0);
                title="Project viva";
            }
            default -> throw new ResponseStatusException(HttpStatus.BAD_REQUEST);
        }
        long score=a.answers().stream().filter(Boolean.TRUE::equals).count();
        String key=a.attemptId().toString();
        db.update("""
            INSERT INTO assessment_results(user_id,attempt_id,kind,topic,title,score,total,answers)
            VALUES(?,?,?,?,?,?,?,?) ON DUPLICATE KEY UPDATE id=id
            """,id,key,graded?"graded":a.kind(),topic,title,score,total,a.answers().toString());
        Result saved=db.queryForObject("SELECT * FROM assessment_results WHERE user_id=? AND attempt_id=?",
            this::row,id,key);
        if(!saved.kind().equals(a.kind()) || saved.topic()!=topic || !saved.title().equals(title)
            || !saved.answers().equals(a.answers())) throw new ResponseStatusException(HttpStatus.CONFLICT);
        return saved;
    }

    @DeleteMapping("/results")
    @Transactional
    public Map<String,Integer> clear(@AuthenticationPrincipal Jwt jwt) {
        db.queryForObject("SELECT id FROM users WHERE id=? FOR UPDATE",Long.class,jwt.getSubject());
        db.update("UPDATE skill_passports SET revoked_at=NOW(3) WHERE user_id=? AND revoked_at IS NULL",jwt.getSubject());
        int count=db.update("DELETE FROM assessment_results WHERE user_id=?",Long.parseLong(jwt.getSubject()));
        return Map.of("deleted",count);
    }
}
