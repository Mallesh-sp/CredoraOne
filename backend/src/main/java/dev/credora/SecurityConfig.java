package dev.credora;

import com.nimbusds.jose.jwk.source.ImmutableSecret;
import jakarta.servlet.http.*;
import jakarta.servlet.*;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.filter.OncePerRequestFilter;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.*;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.oauth2.core.*;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.*;
import org.springframework.security.oauth2.server.resource.authentication.JwtAuthenticationToken;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.csrf.*;
import org.springframework.web.util.WebUtils;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
import javax.crypto.SecretKey;
import javax.crypto.KeyGenerator;
import javax.crypto.spec.SecretKeySpec;
import java.time.Duration;
import java.util.*;

@Configuration
class SecurityConfig {
    static final String COOKIE="sp_access";
    // Stable issuer for sessions created before the rebrand.
    static final String ISSUER="skillproof";
    @Bean BCryptPasswordEncoder encoder() { return new BCryptPasswordEncoder(12); }

    @Bean SecretKey signingKey(@Value("${JWT_SECRET:}") String secret) throws Exception {
        if(secret.isBlank()) {
            KeyGenerator generator=KeyGenerator.getInstance("HmacSHA256");
            generator.init(256);
            return generator.generateKey();
        }
        byte[] key=Base64.getDecoder().decode(secret);
        if(key.length<32) throw new IllegalStateException("JWT_SECRET requires at least 32 random bytes in Base64");
        return new SecretKeySpec(key,"HmacSHA256");
    }

    @Bean JwtEncoder signer(SecretKey key) {
        return new NimbusJwtEncoder(new ImmutableSecret<>(key));
    }

    @Bean JwtDecoder verifier(SecretKey key,JdbcTemplate db) {
        var decoder=NimbusJwtDecoder.withSecretKey(key).macAlgorithm(MacAlgorithm.HS256).build();
        OAuth2TokenValidator<Jwt> validAccount=jwt->{
            Long version=jwt.getClaim("ver");
            boolean active=jwt.getExpiresAt()!=null && version!=null &&
                Boolean.TRUE.equals(db.queryForObject("""
                    SELECT EXISTS(SELECT 1 FROM accounts WHERE user_id=? AND account_role=? AND session_version=?)
                    """,Boolean.class,jwt.getSubject(),jwt.getClaimAsString("role"),version));
            return active ? OAuth2TokenValidatorResult.success() :
                OAuth2TokenValidatorResult.failure(new OAuth2Error("invalid_token"));
        };
        decoder.setJwtValidator(new DelegatingOAuth2TokenValidator<>(
            new JwtTimestampValidator(Duration.ZERO),new JwtIssuerValidator(ISSUER),validAccount));
        return decoder;
    }

    @Bean SecurityFilterChain chain(HttpSecurity http, JwtDecoder decoder,
            @Value("${app.allowed-origin:}") String frontendOrigin) throws Exception {
        if (!frontendOrigin.isBlank()) {
            var origin = java.net.URI.create(frontendOrigin);
            if (origin.getHost() == null || origin.getUserInfo() != null ||
                !frontendOrigin.equals("https://" + origin.getRawAuthority()) &&
                !frontendOrigin.equals("http://localhost:8080")) {
                throw new IllegalArgumentException("FRONTEND_ORIGIN requires an exact HTTPS origin without a path");
            }
            var cors = new CorsConfiguration();
            cors.setAllowedOrigins(List.of(frontendOrigin));
            cors.setAllowCredentials(true);
            cors.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "OPTIONS"));
            cors.setAllowedHeaders(List.of("Content-Type", "X-Credora", "X-Account", "X-XSRF-TOKEN"));
            var routes = new UrlBasedCorsConfigurationSource();
            routes.registerCorsConfiguration("/api/**", cors);
            http.cors(c -> c.configurationSource(routes));
        }
        var csrf=new CookieCsrfTokenRepository();
        csrf.setCookieCustomizer(c->c.sameSite("Strict").path("/api"));
        http.sessionManagement(s->s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .requestCache(c->c.disable()).logout(c->c.disable())
            .csrf(c->c.csrfTokenRepository(csrf))
            .authorizeHttpRequests(a->a
                .requestMatchers("/api/auth/csrf","/api/auth/login","/api/auth/register").permitAll()
                .requestMatchers(org.springframework.http.HttpMethod.GET,"/api/verify").permitAll()
                .requestMatchers("/api/tools/**","/api/passports","/api/passports/**","/api/results","/api/results/**").hasRole("STUDENT")
                .requestMatchers("/api/recruiter/**").hasRole("RECRUITER")
                .requestMatchers("/api/**").authenticated()
                .anyRequest().permitAll())
            .exceptionHandling(e->e.authenticationEntryPoint((req,res,ex)->res.setStatus(401)))
            .addFilterBefore(new OncePerRequestFilter() {
                @Override
                protected void doFilterInternal(HttpServletRequest req, HttpServletResponse res,
                                                 FilterChain next) throws ServletException, java.io.IOException {
                    String path=req.getRequestURI();
                    Cookie cookie=WebUtils.getCookie(req,COOKIE);
                    if(cookie!=null && path.startsWith("/api/") && !path.equals("/api/verify") && !path.equals("/api/auth/csrf")
                        && !path.equals("/api/auth/login") && !path.equals("/api/auth/register")) {
                        try {
                            Jwt jwt=decoder.decode(cookie.getValue());
                            String expected=req.getHeader("X-Account");
                            if(expected!=null && !expected.equals(jwt.getSubject())) {
                                res.setStatus(401);
                                return;
                            }
                            var authentication=new JwtAuthenticationToken(jwt,List.of(
                                new SimpleGrantedAuthority("ROLE_"+jwt.getClaimAsString("role"))));
                            var context=SecurityContextHolder.createEmptyContext();
                            context.setAuthentication(authentication);
                            SecurityContextHolder.setContext(context);
                        } catch(JwtException | IllegalArgumentException ex) {
                            res.setStatus(401);
                            return;
                        }
                    }
                    next.doFilter(req,res);
                }
            }, org.springframework.security.web.access.intercept.AuthorizationFilter.class);
        return http.build();
    }
}
