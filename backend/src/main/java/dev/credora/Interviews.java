package dev.credora;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.net.URI;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.util.logging.Logger;
import java.net.http.*;
import java.time.*;
import java.util.*;

@RestController
@RequestMapping("/api/interviews")
public class Interviews {
    private final JdbcTemplate db;
    private final ObjectMapper json;
    private final String clientId, clientSecret, refreshToken, sender;
    private static final Logger LOG=Logger.getLogger(Interviews.class.getName());
    private final HttpClient http=HttpClient.newBuilder().connectTimeout(Duration.ofSeconds(4)).build();
    Interviews(JdbcTemplate db,ObjectMapper json,@Value("${GMAIL_CLIENT_ID:}") String clientId,@Value("${GMAIL_CLIENT_SECRET:}") String clientSecret,@Value("${GMAIL_REFRESH_TOKEN:}") String refreshToken,@Value("${GMAIL_FROM:}") String sender){this.db=db;this.json=json;this.clientId=clientId;this.clientSecret=clientSecret;this.refreshToken=refreshToken;this.sender=sender;}
    record Schedule(long studentId,String jobRole,long startsMs,int durationMinutes,String meetUrl,String instructions,String interviewRound,String interviewType,String interviewerName,String interviewerTitle){}
    record Action(String status,int version){}
    private static void check(boolean ok){if(!ok)throw new ResponseStatusException(HttpStatus.BAD_REQUEST);}
    private static long id(Jwt j){return Long.parseLong(j.getSubject());}
    private static boolean recruiter(Jwt j){return "RECRUITER".equals(j.getClaimAsString("role"));}
    private static void role(Jwt j){if(!recruiter(j)&&!"STUDENT".equals(j.getClaimAsString("role")))throw new ResponseStatusException(HttpStatus.FORBIDDEN);}
    private static void requireRecruiter(Jwt j){if(!recruiter(j))throw new ResponseStatusException(HttpStatus.FORBIDDEN);}
    private static String safe(String s){return s==null?"":s.strip();}
    private static void validate(Schedule s){check(safe(s.interviewRound()).length()<=30&&safe(s.interviewType()).length()<=30&&safe(s.interviewerName()).length()<=100&&safe(s.interviewerTitle()).length()<=100);check(s.jobRole()!=null&&!s.jobRole().isBlank()&&s.jobRole().length()<=100&&s.startsMs()>System.currentTimeMillis()&&s.startsMs()<System.currentTimeMillis()+366L*86400000&&s.durationMinutes()>=15&&s.durationMinutes()<=180&&s.instructions()!=null&&s.instructions().length()<=2000&&s.meetUrl()!=null&&s.meetUrl().matches("https://meet\\.google\\.com/[a-z]{3}-[a-z]{4}-[a-z]{3}"));}
    private static final String SELECT="SELECT i.*,u.display_name AS student_name,r.display_name AS recruiter_name,a.company FROM interviews i JOIN users u ON u.id=i.student_id JOIN users r ON r.id=i.recruiter_id JOIN accounts a ON a.user_id=i.recruiter_id ";
    @GetMapping public List<Map<String,Object>> list(@AuthenticationPrincipal Jwt j){role(j);return db.queryForList(SELECT+" WHERE i."+(recruiter(j)?"recruiter_id":"student_id")+"=? ORDER BY i.starts_ms DESC LIMIT 200",id(j));}
    private Map<String,Object> owned(Jwt j,String key){role(j);return db.queryForList(SELECT+" WHERE i.id=? AND i."+(recruiter(j)?"recruiter_id":"student_id")+"=?",key,id(j)).stream().findFirst().orElseThrow(()->new ResponseStatusException(HttpStatus.NOT_FOUND));}
    @PostMapping public Map<String,Object> create(@AuthenticationPrincipal Jwt j,@RequestBody Schedule s){requireRecruiter(j);validate(s);
        String key=UUID.randomUUID().toString();
        int n=db.update("INSERT INTO interviews(id,recruiter_id,student_id,job_role,starts_ms,duration_minutes,meet_url,instructions,interview_round,interview_type,interviewer_name,interviewer_title) SELECT ?,s.recruiter_id,s.student_id,?,?,?,?,?,?,?,?,? FROM recruiter_shortlist s JOIN accounts a ON a.user_id=s.student_id WHERE s.recruiter_id=? AND s.student_id=? AND a.discoverable=TRUE AND a.account_role='STUDENT'",key,s.jobRole().strip(),s.startsMs(),s.durationMinutes(),s.meetUrl(),s.instructions(),safe(s.interviewRound()),safe(s.interviewType()),safe(s.interviewerName()),safe(s.interviewerTitle()),id(j),s.studentId());
        if(n!=1)throw new ResponseStatusException(HttpStatus.NOT_FOUND);return result(j,key,"Interview invitation");}
    @PutMapping("/{key}") public Map<String,Object> reschedule(@AuthenticationPrincipal Jwt j,@PathVariable String key,@RequestBody Schedule s){requireRecruiter(j);validate(s);var old=owned(j,key);
        int n=db.update("UPDATE interviews SET job_role=?,starts_ms=?,duration_minutes=?,meet_url=?,instructions=?,interview_round=?,interview_type=?,interviewer_name=?,interviewer_title=?,status='INVITED',version=version+1 WHERE id=? AND recruiter_id=? AND version=? AND status IN ('INVITED','ACCEPTED','DECLINED')",s.jobRole().strip(),s.startsMs(),s.durationMinutes(),s.meetUrl(),s.instructions(),safe(s.interviewRound()),safe(s.interviewType()),safe(s.interviewerName()),safe(s.interviewerTitle()),key,id(j),old.get("version"));if(n!=1)throw new ResponseStatusException(HttpStatus.CONFLICT);return result(j,key,"Interview rescheduled");}
    @PutMapping("/{key}/status") public Map<String,Object> action(@AuthenticationPrincipal Jwt j,@PathVariable String key,@RequestBody Action a){var old=owned(j,key);String before=String.valueOf(old.get("status"));String next=a.status();check(next!=null);
        boolean allowed=recruiter(j)?(next.equals("CANCELLED")&&Set.of("INVITED","ACCEPTED","DECLINED").contains(before))||(next.equals("COMPLETED")&&before.equals("ACCEPTED")&&((Number)old.get("starts_ms")).longValue()<=System.currentTimeMillis()):Set.of("ACCEPTED","DECLINED").contains(next)&&before.equals("INVITED")&&((Number)old.get("starts_ms")).longValue()>System.currentTimeMillis();
        if(!allowed)throw new ResponseStatusException(HttpStatus.CONFLICT);
        int n=db.update("UPDATE interviews SET status=?,version=version+1 WHERE id=? AND version=? AND "+(recruiter(j)?"recruiter_id":"student_id")+"=?",next,key,a.version(),id(j));if(n!=1)throw new ResponseStatusException(HttpStatus.CONFLICT);return result(j,key,"Interview "+next.toLowerCase(Locale.ROOT));}
    private Map<String,Object> result(Jwt j,String key,String subject){var row=owned(j,key);var out=new LinkedHashMap<String,Object>(row);out.put("email_delivery",notifyOther(j,row,subject));return out;}
    private static String enc(String s){return URLEncoder.encode(s,StandardCharsets.UTF_8);}
    private String notifyOther(Jwt j,Map<String,Object> row,String subject){
        if(clientId.isBlank()||clientSecret.isBlank()||refreshToken.isBlank()||sender.isBlank())return "NOT_CONFIGURED";
        try{
            String to=db.queryForObject("SELECT email FROM accounts WHERE user_id=?",String.class,row.get(recruiter(j)?"student_id":"recruiter_id"));
            if(to==null||!to.matches("[^\\s@,;<>]+@[^\\s@,;<>]+")||!sender.matches("[^\\s@,;<>]+@[^\\s@,;<>]+"))return "FAILED";
            String form="grant_type=refresh_token&client_id="+enc(clientId)+"&client_secret="+enc(clientSecret)+"&refresh_token="+enc(refreshToken);
            var token=http.send(HttpRequest.newBuilder(URI.create("https://oauth2.googleapis.com/token")).timeout(Duration.ofSeconds(10)).header("Content-Type","application/x-www-form-urlencoded").POST(HttpRequest.BodyPublishers.ofString(form)).build(),HttpResponse.BodyHandlers.ofString());
            if(token.statusCode()!=200){LOG.warning("Gmail token exchange HTTP "+token.statusCode());return "FAILED";}
            String access=json.readTree(token.body()).path("access_token").asText();
            if(access.isBlank())return "FAILED";
            String body="CREDORA | Recruitment\n\n"+subject+"\nRole: "+row.get("job_role")+"\nTime (IST): "+Instant.ofEpochMilli(((Number)row.get("starts_ms")).longValue()).atZone(ZoneId.of("Asia/Kolkata")).format(java.time.format.DateTimeFormatter.ofPattern("dd MMM yyyy, hh:mm a",Locale.ENGLISH))+"\nDuration: "+row.get("duration_minutes")+" minutes\nCompany: "+row.get("company")+"\nRound: "+row.get("interview_round")+"\nInterview type: "+row.get("interview_type")+"\nInterviewer: "+row.get("interviewer_name")+" "+row.get("interviewer_title")+"\n\n"+(Set.of("INVITED","ACCEPTED").contains(String.valueOf(row.get("status")))?"Google Meet: "+row.get("meet_url")+"\n":"")+"Instructions: "+row.get("instructions")+"\n\nPlease sign in to Credora to view the interview and respond.\nhttps://credoraone.netlify.app/\n\nRegards,\nCredora Recruitment";
            String mime="From: Credora <"+sender+">\r\nTo: "+to+"\r\nSubject: Credora | "+subject+"\r\nMIME-Version: 1.0\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n"+Base64.getMimeEncoder().encodeToString(body.getBytes(StandardCharsets.UTF_8));
            String raw=Base64.getUrlEncoder().withoutPadding().encodeToString(mime.getBytes(StandardCharsets.UTF_8));
            var req=HttpRequest.newBuilder(URI.create("https://gmail.googleapis.com/gmail/v1/users/me/messages/send")).timeout(Duration.ofSeconds(10)).header("Authorization","Bearer "+access).header("Content-Type","application/json").POST(HttpRequest.BodyPublishers.ofString(json.writeValueAsString(Map.of("raw",raw)))).build();
            int status=http.send(req,HttpResponse.BodyHandlers.discarding()).statusCode();
            if(status<200||status>=300)LOG.warning("Gmail send HTTP "+status);
            return status>=200&&status<300?"SUBMITTED":"FAILED";
        }catch(Exception e){if(e instanceof InterruptedException)Thread.currentThread().interrupt();LOG.warning("Gmail notification failed: "+e.getClass().getSimpleName());return "FAILED";}
    }
}
