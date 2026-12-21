package dev.credora;

import java.util.*;
import org.junit.jupiter.api.*;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.*;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.oauth2.jwt.*;
import org.springframework.web.server.ResponseStatusException;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;
import static org.mockito.ArgumentMatchers.*;

class RecruiterTest {
    JdbcTemplate db=mock(JdbcTemplate.class);
    Jwt jwt=mock(Jwt.class);
    Accounts accounts=new Accounts(db,mock(BCryptPasswordEncoder.class),mock(JwtEncoder.class),true);
    @BeforeEach void setUp(){when(jwt.getSubject()).thenReturn("42");}

    @ParameterizedTest @ValueSource(strings={"Saved","Reviewing","Interview"})
    void scopedReview(String stage) {
        when(db.queryForList(anyString(),eq(Long.class),eq(42L),eq(7L))).thenReturn(List.of(7L));
        var result=accounts.review(jwt,7,new Accounts.Review(stage,"  Ask about Java  "));
        assertEquals(new Accounts.Review(stage,"Ask about Java"),result);
        verify(db).update(contains("recruiter_reviews"),eq(42L),eq(7L),eq(stage),eq(result.notes()),eq(stage),eq(result.notes()));
    }
    @Test void hiddenOrNotShortlisted() {
        var ex=assertThrows(ResponseStatusException.class,
            ()->accounts.review(jwt,8,new Accounts.Review("Saved","")));
        assertEquals(404,ex.getStatusCode().value());
        verify(db).queryForList(contains("discoverable=TRUE"),eq(Long.class),eq(42L),eq(8L));
        verifyNoMoreInteractions(db);
    }
    @Test void invalidReviewNeverWrites(){
        for(var r:List.of(new Accounts.Review("Unknown",""),new Accounts.Review(null,""),
                new Accounts.Review("Interview",null),new Accounts.Review("Saved","a".repeat(1001)))){
            var ex=assertThrows(ResponseStatusException.class,()->accounts.review(jwt,7,r));
            assertEquals(400,ex.getStatusCode().value());
        }
        verifyNoInteractions(db);
    }
    @Test void directoryIsScoped(){
        accounts.candidates(jwt);
        verify(db).queryForList(contains("a.discoverable=TRUE"),eq("42"));
    }
    @Test void removalUsesAuthenticatedRecruiter(){
        assertFalse(accounts.shortlist(jwt,10,false).get("selected"));
        verify(db).update(contains("DELETE FROM recruiter_shortlist"),eq("42"),eq(10L));
    }
    @Test void incompleteAssessmentIsRejected() throws Exception{
        var results=new ResultsController(db,new com.fasterxml.jackson.databind.ObjectMapper());
        for(int n:List.of(3,24,26)){
            var input=new ResultsController.Attempt(UUID.randomUUID(),"assessment",0,null,null,Collections.nCopies(n,"a"));
            assertEquals(400,assertThrows(ResponseStatusException.class,()->results.save(jwt,input)).getStatusCode().value());
        }
        verifyNoInteractions(db);
    }
    @Test void duplicateBookmarksAreRejected() throws Exception{
        var results=new ResultsController(db,new com.fasterxml.jackson.databind.ObjectMapper());
        var edit=new ResultsController.Edit("Dev","Java backend","",true,List.of(1,1),List.of());
        assertEquals(400,assertThrows(ResponseStatusException.class,()->results.edit(jwt,edit)).getStatusCode().value());
        verifyNoInteractions(db);
    }
}
