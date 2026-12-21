package dev.credora;

import com.fasterxml.jackson.databind.*;
import java.net.http.HttpRequest;
import java.util.*;
import org.junit.jupiter.api.*;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;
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
        Fake(){super(new ObjectMapper(),"fixture","test","");}
        @Override JsonNode send(HttpRequest.Builder req,Object body,int seconds)throws Exception{
            if(body!=null)payload=body;
            return json.readTree(responses.remove());
        }
        void gemini(String text)throws Exception{
            responses.add(json.writeValueAsString(Map.of("candidates",List.of(Map.of("content",Map.of("parts",List.of(Map.of("text",text))))))));
        }
    }
    Fake fake=new Fake();
    @ParameterizedTest @ValueSource(strings={"java","python"})
    void judge(String lang){
        fake.responses.add("{\"token\":\"1234567890-abc\"}");
        fake.responses.add("{\"status\":{\"id\":3,\"description\":\"Accepted\"},\"stdout\":\"MjUK\",\"stderr\":null}");
        var out=fake.run(user,new LearningTools.Run(lang,"code",""));
        assertEquals("25\n",out.stdout());
        assertEquals(lang.equals("java")?91:100,json.valueToTree(fake.payload).path("language_id").asInt());
        assertEquals(false,json.valueToTree(fake.payload).path("enable_network").asBoolean(true));
    }
    @Test void rejectUnknownLanguage(){
        assertEquals(400,assertThrows(ResponseStatusException.class,()->fake.run(user,new LearningTools.Run("other","a",""))).getStatusCode().value());
        assertNull(fake.payload);
    }
    @Test void noKey(){
        var tools=new LearningTools(json,"","test","");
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
