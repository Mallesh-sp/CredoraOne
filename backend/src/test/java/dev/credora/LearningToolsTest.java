package dev.credora;

import com.fasterxml.jackson.databind.*;
import java.net.http.HttpRequest;
import java.util.*;
import org.junit.jupiter.api.*;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.server.ResponseStatusException;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class LearningToolsTest {
    private final ObjectMapper json=new ObjectMapper();
    private final Jwt user=mock(Jwt.class);
    class Fake extends LearningTools{
        Queue<String> responses=new ArrayDeque<>();
        Object payload;
        Fake(){super(new ObjectMapper(),"fixture","test");}
        @Override JsonNode send(HttpRequest.Builder req,Object body,int seconds)throws Exception{
            if(body!=null)payload=body;
            return json.readTree(responses.remove());
        }
        void gemini(String text)throws Exception{
            responses.add(json.writeValueAsString(Map.of("candidates",List.of(Map.of("content",Map.of("parts",List.of(Map.of("text",text))))))));
        }
    }
    Fake fake=new Fake();
    @Test void noKey(){
        var tools=new LearningTools(json,"","test");
        assertFalse(tools.status().get("geminiConfigured"));
        assertEquals(503,assertThrows(ResponseStatusException.class,()->tools.analyze(user,new LearningTools.Resume("Java","Hello"))).getStatusCode().value());
    }
    @Test void resume()throws Exception{
        fake.gemini("{\"strengths\":[\"Java\",\"SQL\",\"Git\"],\"gaps\":[\"1\",\"2\",\"3\"],\"edits\":[\"a\",\"b\",\"c\"]}");
        assertEquals("Java",fake.analyze(user,new LearningTools.Resume("Java","Project")).get("strengths").get(0));
    }
    @Test void viva()throws Exception{
        fake.gemini("{\"questions\":[\"a\",\"b\",\"c\"],\"hints\":[\"x\",\"y\",\"z\"]}");
        assertEquals(3,fake.viva(user,new LearningTools.Viva("user/project","Java","Demo",List.of("src"))).get("questions").size());
    }
    @Test void rejectIncompleteOutput()throws Exception{
        fake.gemini("{}");
        assertEquals(502,assertThrows(ResponseStatusException.class,()->fake.analyze(user,new LearningTools.Resume("Java","Project"))).getStatusCode().value());
    }
}
