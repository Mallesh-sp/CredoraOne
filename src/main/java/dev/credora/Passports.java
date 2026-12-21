package dev.credora;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import javax.crypto.*;
import javax.crypto.spec.SecretKeySpec;
import java.net.URI;
import java.nio.file.*;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.time.*;
import java.util.*;

@org.springframework.boot.sql.init.dependency.DependsOnDatabaseInitialization
@RestController
@RequestMapping("/api")
public class Passports {
    record Skill(String subject,int score,int total,long resultId) {}
    record Snapshot(String id,String name,String date,List<Skill> skills) {}
    record Credential(Snapshot passport,String url,boolean revoked,String pdfHash) {}
    private final JdbcTemplate db;
    private final ObjectMapper mapper;
    private final String base;
    private final SecretKey secret;

    Passports(JdbcTemplate db,ObjectMapper mapper,
              @Value("${PASSPORT_SECRET:}") String configured,
              @Value("${PUBLIC_BASE_URL:http://localhost:8080}") String origin) throws Exception {
        this.db=db; this.mapper=mapper;
        URI uri=URI.create(origin);
        if(uri.getHost()==null || !Set.of("http","https").contains(uri.getScheme()) ||
            uri.getQuery()!=null || uri.getFragment()!=null || uri.getUserInfo()!=null ||
            !Set.of("","/").contains(uri.getPath()) || origin.length()>180)
            throw new IllegalArgumentException("PUBLIC_BASE_URL must be an HTTP(S) origin");
        base=origin.replaceAll("/+$","");
        byte[] key;
        if(!configured.isBlank()) key=Base64.getDecoder().decode(configured);
        else {
            Path folder=Files.createDirectories(Path.of("keys"));
            Path file=folder.resolve("passport.key");
            if(Files.notExists(file)) {
                if(db.queryForObject("SELECT COUNT(*) FROM skill_passports",Long.class)>0)
                    throw new IllegalStateException("Restore the passport signing key before restarting");
                KeyGenerator generator=KeyGenerator.getInstance("HmacSHA256");
                generator.init(256);
                if(Files.getFileStore(folder).supportsFileAttributeView("posix"))
                    Files.createFile(file,java.nio.file.attribute.PosixFilePermissions.asFileAttribute(
                        java.nio.file.attribute.PosixFilePermissions.fromString("rw-------")));
                else Files.createFile(file);
                Files.write(file,generator.generateKey().getEncoded());
            }
            key=Files.readAllBytes(file);
        }
        if(key.length<32) throw new IllegalStateException("Use at least 32 random bytes for PASSPORT_SECRET");
        secret=new SecretKeySpec(key,"HmacSHA256");
    }

    private String sign(String purpose, byte[] payload) throws Exception {
        Mac mac=Mac.getInstance("HmacSHA256");
        mac.init(secret);
        mac.update((purpose+"\n").getBytes(StandardCharsets.UTF_8));
        return Base64.getUrlEncoder().withoutPadding().encodeToString(mac.doFinal(payload));
    }
    private boolean matches(String a,String b) {
        return MessageDigest.isEqual(a.getBytes(StandardCharsets.UTF_8),b.getBytes(StandardCharsets.UTF_8));
    }
    private String link(String id,String sig) { return base+"/verify.html#"+id+"."+sig; }
    private static ResponseStatusException invalid(){return new ResponseStatusException(HttpStatus.NOT_FOUND);}
    private static String hash(byte[] pdf) throws Exception {
        return HexFormat.of().formatHex(MessageDigest.getInstance("SHA-256").digest(pdf));
    }
    private Credential checked(String id,long owner,String raw,String sig,boolean revoked) throws Exception {
        if(!matches(sign("passport-v1/"+owner,raw.getBytes(StandardCharsets.UTF_8)),sig))throw invalid();
        Snapshot snap=mapper.readValue(raw,Snapshot.class);
        if(!snap.id().equals(id))throw invalid();
        return new Credential(snap,revoked?null:link(id,sig),revoked,null);
    }
    @PostMapping("/passports")
    @Transactional(rollbackFor=Exception.class)
    public Credential issue(@AuthenticationPrincipal Jwt jwt) throws Exception {
        long user=Long.parseLong(jwt.getSubject());
        String name=db.queryForObject("SELECT display_name FROM users WHERE id=? FOR UPDATE",String.class,user);
        List<Skill> skills=db.query("""
            SELECT r.* FROM assessment_results r JOIN
              (SELECT MAX(id) AS latest FROM assessment_results WHERE user_id=? AND kind='graded' AND total=45 GROUP BY topic) t
              ON r.id=t.latest ORDER BY r.topic
            """,(rs,n)->new Skill(rs.getString("title"),rs.getInt("score"),rs.getInt("total"),rs.getLong("id")),user);
        if(skills.isEmpty()) throw new ResponseStatusException(HttpStatus.UNPROCESSABLE_ENTITY);
        List<String> active=db.query("SELECT certificate_id FROM skill_passports WHERE user_id=? AND revoked_at IS NULL ORDER BY issued_at DESC LIMIT 1",
            (rs,n)->rs.getString(1),user);
        if(!active.isEmpty()) {
            Credential last=load(active.get(0),user);
            if(last.passport().name().equals(name) && last.passport().skills().equals(skills)
                && last.passport().date().equals(LocalDate.now(ZoneOffset.UTC).toString()))return last;
        }
        String id="CR-"+UUID.randomUUID().toString().toUpperCase(Locale.ROOT);
        Snapshot snap=new Snapshot(id,name,LocalDate.now(ZoneOffset.UTC).toString(),skills);
        String raw=mapper.writeValueAsString(snap);
        String sig=sign("passport-v1/"+user,raw.getBytes(StandardCharsets.UTF_8));
        String url=link(id,sig);
        byte[] pdf=CertificatePdf.render(snap,url);
        db.update("""
            INSERT INTO skill_passports(certificate_id,user_id,snapshot,signature,pdf,pdf_signature)
            VALUES(?,?,?,?,?,?)
            """,id,user,raw,sig,pdf,sign("pdf-v1/"+id,pdf));
        return new Credential(snap,url,false,null);
    }
    private Credential load(String id,long user) throws Exception {
        var row=db.queryForList("SELECT snapshot,signature,revoked_at FROM skill_passports WHERE user_id=? AND certificate_id=?",user,id)
            .stream().findFirst().orElseThrow(Passports::invalid);
        return checked(id,user,(String)row.get("snapshot"),(String)row.get("signature"),row.get("revoked_at")!=null);
    }
    @GetMapping("/passports")
    public List<Credential> list(@AuthenticationPrincipal Jwt jwt) throws Exception {
        long user=Long.parseLong(jwt.getSubject());
        List<Credential> results=new ArrayList<>();
        var rows=db.queryForList("SELECT certificate_id,snapshot,signature,revoked_at FROM skill_passports WHERE user_id=? ORDER BY issued_at DESC",user);
        for(var r:rows)results.add(checked((String)r.get("certificate_id"),user,(String)r.get("snapshot"),
            (String)r.get("signature"),r.get("revoked_at")!=null));
        return results;
    }
    @DeleteMapping("/passports/{id}")
    public Map<String,Boolean> revoke(@PathVariable String id,@AuthenticationPrincipal Jwt jwt) {
        int changed=db.update("UPDATE skill_passports SET revoked_at=NOW(3) WHERE certificate_id=? AND user_id=? AND revoked_at IS NULL",
            id,jwt.getSubject());
        if(changed!=1)throw invalid();
        return Map.of("revoked",true);
    }
    private byte[] pdf(String id,long user) throws Exception {
        var r=db.queryForList("SELECT pdf,pdf_signature FROM skill_passports WHERE certificate_id=? AND user_id=? AND revoked_at IS NULL",
            id,user).stream().findFirst().orElseThrow(Passports::invalid);
        byte[] content=(byte[])r.get("pdf");
        if(!matches(sign("pdf-v1/"+id,content),(String)r.get("pdf_signature"))) throw invalid();
        return content;
    }
    @GetMapping("/passports/{id}/certificate.pdf")
    public ResponseEntity<byte[]> download(@PathVariable String id,@AuthenticationPrincipal Jwt jwt) throws Exception {
        long user=Long.parseLong(jwt.getSubject());
        if(load(id,user).revoked())throw invalid();
        return ResponseEntity.ok().contentType(MediaType.APPLICATION_PDF).cacheControl(CacheControl.noStore())
            .header("Content-Disposition","attachment; filename=\""+id+".pdf\"").body(pdf(id,user));
    }

    @GetMapping("/verify")
    public ResponseEntity<Map<String,Object>> verify(
            @RequestParam(required=false) String token,
            @RequestParam(required=false) String code) throws Exception {
        if ((token==null)==(code==null)) throw invalid();
        String id;
        if(token!=null){
            if(!token.matches("(?:CR|SP)-[A-F0-9-]{36}\\.[a-zA-Z0-9_-]{43}"))throw invalid();
            id=token.substring(0,39);
        } else {
            id=code.strip().toUpperCase(Locale.ROOT);
        }
        if(!id.matches("(?:CR|SP)-[A-F0-9]{8}(?:-[A-F0-9]{4}){3}-[A-F0-9]{12}"))throw invalid();
        var r=db.queryForList("SELECT user_id,signature FROM skill_passports WHERE certificate_id=?",id)
                .stream().findFirst().orElseThrow(Passports::invalid);
        if(token!=null && !matches(token.substring(40),(String)r.get("signature")))throw invalid();
        long owner=((Number)r.get("user_id")).longValue();
        Credential c=load(id,owner);
        if(c.revoked())throw new ResponseStatusException(HttpStatus.GONE);
        Snapshot s=c.passport();
        var results=s.skills().stream().map(x->Map.of("subject",x.subject(),"score",x.score(),"total",x.total())).toList();
        return ResponseEntity.ok().cacheControl(CacheControl.noStore()).body(
            Map.of("name",s.name(),"id",s.id(),"date",s.date(),"skills",results,"pdfHash",hash(pdf(id,owner))));
    }
}
