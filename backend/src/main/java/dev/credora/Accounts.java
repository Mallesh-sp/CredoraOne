package dev.credora;

import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.dao.DuplicateKeyException;
import org.springframework.http.*;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.*;
import org.springframework.security.web.csrf.CsrfToken;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import java.time.*;
import java.nio.charset.StandardCharsets;
import java.util.*;

@RestController
@RequestMapping("/api")
public class Accounts {
    private final JdbcTemplate db;
    private final BCryptPasswordEncoder bcrypt;
    private final JwtEncoder signer;
    private final boolean secure;
    private final String dummy;
    private static final Duration TTL=Duration.ofHours(2);

    Accounts(JdbcTemplate db,BCryptPasswordEncoder bcrypt,JwtEncoder signer,
             @Value("${app.secure-cookie}") boolean secure) {
        this.db=db; this.bcrypt=bcrypt; this.signer=signer; this.secure=secure;
        dummy=bcrypt.encode(UUID.randomUUID().toString());
    }

    record Registration(String name,String email,String password,String role,String company) {}
    record Login(String email,String password) {}
    record User(long id,String role,String hash,long version) {}

    @GetMapping("/auth/csrf")
    public Map<String,String> csrf(CsrfToken token) {
        return Map.of("token",token.getToken(),"header",token.getHeaderName());
    }

    private static void validate(boolean ok) {
        if(!ok) throw new ResponseStatusException(HttpStatus.BAD_REQUEST);
    }
    private static String email(String input) {
        validate(input!=null);
        String value=input.strip().toLowerCase(Locale.ROOT);
        validate(value.length()<=254 && value.matches("[a-z0-9._%+'-]+@[a-z0-9.-]+[.][a-z]{2,63}"));
        return value;
    }
    private static void password(String p) {
        validate(p!=null && !p.isBlank() && p.length()>=10 && p.getBytes(StandardCharsets.UTF_8).length<=72);
    }

    @PostMapping("/auth/register")
    @ResponseStatus(HttpStatus.CREATED)
    @Transactional
    public Map<String,String> register(@RequestBody Registration r,HttpServletResponse res) {
        String address=email(r.email());
        password(r.password());
        validate(r.name()!=null && !r.name().isBlank() && r.name().length()<=35);
        validate("STUDENT".equals(r.role()) || "RECRUITER".equals(r.role()));
        String company="RECRUITER".equals(r.role()) ? r.company() : "";
        validate(company!=null && company.length()<=100);
        String hash=bcrypt.encode(r.password());
        db.update("""
            INSERT INTO users(guest_hash,display_name,bookmarks,shortlist)
            VALUES(SHA2(?,256),?,JSON_ARRAY(),JSON_ARRAY())
            """,UUID.randomUUID().toString(),r.name().strip());
        long id=db.queryForObject("SELECT LAST_INSERT_ID()",Long.class);
        try {
            db.update("INSERT INTO accounts(user_id,email,password_hash,account_role,company) VALUES(?,?,?,?,?)",
                id,address,hash,r.role(),company.strip());
        } catch(DuplicateKeyException ex) {
            throw new ResponseStatusException(HttpStatus.CONFLICT);
        }
        return issue(new User(id,r.role(),hash,0),res);
    }

    @PostMapping("/auth/login")
    public Map<String,String> login(@RequestBody Login input,HttpServletResponse res) {
        password(input.password());
        User u=db.query("SELECT * FROM accounts WHERE email=?", (rs,n)->new User(
            rs.getLong("user_id"),rs.getString("account_role"),rs.getString("password_hash"),
            rs.getLong("session_version")),email(input.email())).stream().findFirst().orElse(null);
        if(!bcrypt.matches(input.password(),u==null?dummy:u.hash()) || u==null)
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED);
        return issue(u,res);
    }

    private Map<String,String> issue(User u,HttpServletResponse res) {
        Instant now=Instant.now();
        var claims=JwtClaimsSet.builder().issuer(SecurityConfig.ISSUER).subject(Long.toString(u.id()))
            .issuedAt(now).expiresAt(now.plus(TTL)).id(UUID.randomUUID().toString())
            .claim("role",u.role()).claim("ver",u.version()).build();
        var header=JwsHeader.with(MacAlgorithm.HS256).build();
        cookie(res,signer.encode(JwtEncoderParameters.from(header,claims)).getTokenValue(),TTL);
        return Map.of("role",u.role());
    }
    private void cookie(HttpServletResponse res,String value,Duration ttl) {
        res.addHeader(HttpHeaders.SET_COOKIE,ResponseCookie.from(SecurityConfig.COOKIE,value)
            .path("/api").httpOnly(true).secure(secure).sameSite("Strict").maxAge(ttl).build().toString());
    }
    @PostMapping("/auth/logout")
    public Map<String,Boolean> logout(@AuthenticationPrincipal Jwt jwt,HttpServletResponse res) {
        db.update("UPDATE accounts SET session_version=session_version+1 WHERE user_id=?",jwt.getSubject());
        cookie(res,"",Duration.ZERO);
        return Map.of("signedOut",true);
    }

    @GetMapping("/recruiter/candidates")
    public List<Map<String,Object>> candidates(@AuthenticationPrincipal Jwt jwt) {
        return db.queryForList("""
            SELECT u.id, u.display_name AS name, u.career_goal AS goal,
                   (s.student_id IS NOT NULL) AS shortlisted, r.title,r.score,r.total,
                   IF(r.kind='graded' AND r.total=45,1,0) AS graded,
                   COALESCE(v.stage,'Saved') AS stage, COALESCE(v.notes,'') AS notes
            FROM accounts a JOIN users u ON a.user_id=u.id
            LEFT JOIN recruiter_shortlist s ON s.student_id=u.id AND s.recruiter_id=?
            LEFT JOIN recruiter_reviews v ON v.recruiter_id=s.recruiter_id AND v.student_id=s.student_id
            LEFT JOIN (
                SELECT user_id, topic, MAX(id) AS latest_id
                FROM assessment_results
                WHERE kind IN ('assessment','graded')
                GROUP BY user_id, topic
            ) latest ON latest.user_id=u.id
            LEFT JOIN assessment_results r ON r.id=latest.latest_id
            WHERE a.account_role='STUDENT' AND a.discoverable=TRUE
            ORDER BY u.id,r.topic
            """,jwt.getSubject());
    }
    @PutMapping("/recruiter/shortlist/{id}")
    public Map<String,Boolean> shortlist(@AuthenticationPrincipal Jwt jwt,@PathVariable long id,
                                         @RequestParam boolean selected) {
        if(selected) {
            int count=db.update("""
                INSERT IGNORE INTO recruiter_shortlist(recruiter_id,student_id)
                SELECT ?,user_id FROM accounts WHERE user_id=? AND account_role='STUDENT' AND discoverable=TRUE
                """,jwt.getSubject(),id);
            if(count==0 && db.queryForObject("SELECT COUNT(*) FROM accounts WHERE user_id=? AND discoverable=TRUE AND account_role='STUDENT'",Integer.class,id)==0)
                throw new ResponseStatusException(HttpStatus.NOT_FOUND);
        } else db.update("DELETE FROM recruiter_shortlist WHERE recruiter_id=? AND student_id=?",jwt.getSubject(),id);
        return Map.of("selected",selected);
    }

    record Review(String stage, String notes) {}

    @PutMapping("/recruiter/shortlist/{id}/review")
    @Transactional
    public Review review(@AuthenticationPrincipal Jwt jwt,@PathVariable long id,@RequestBody Review input) {
        validate(input.stage()!=null && Set.of("Saved","Reviewing","Interview").contains(input.stage())
                && input.notes()!=null && input.notes().length()<=1000);
        long recruiter=Long.parseLong(jwt.getSubject());
        var visible=db.queryForList("""
            SELECT s.student_id FROM recruiter_shortlist s
            JOIN accounts a ON a.user_id=s.student_id
            WHERE s.recruiter_id=? AND s.student_id=? AND a.discoverable=TRUE
              AND a.account_role='STUDENT' FOR UPDATE
            """,Long.class,recruiter,id);
        if(visible.isEmpty())throw new ResponseStatusException(HttpStatus.NOT_FOUND);
        Review review=new Review(input.stage(),input.notes().strip());
        db.update("""
            INSERT INTO recruiter_reviews(recruiter_id,student_id,stage,notes) VALUES(?,?,?,?)
            ON DUPLICATE KEY UPDATE stage=?,notes=?
            """,recruiter,id,review.stage(),review.notes(),review.stage(),review.notes());
        return review;
    }
}
