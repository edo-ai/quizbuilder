package service.llm;
import DTO.AnswerDTO;
import DTO.QuestionToRegenerateDTO;
import dev.langchain4j.model.ollama.OllamaChatModel;
import dev.langchain4j.model.chat.ChatLanguageModel;
import jakarta.enterprise.context.ApplicationScoped;
import org.json.JSONArray;
import org.json.JSONObject;

import java.util.HashMap;
import java.util.List;

@ApplicationScoped
public class OllamaService extends LlmManagerService {

    private String ENDPOINT = "http://host.docker.internal:11434/";

    public String sendPrompt(String question, List<AnswerDTO> answers) {
        HashMap<String, Boolean> answersMap = new HashMap<String, Boolean>();
        for(AnswerDTO answer : answers) {
            answersMap.put(answer.getValue(), answer.getCorrect());
        }

        String markdown = makeQuestionForPrompt(question, answersMap);
        String fullPrompt = this.getPrefixPrompt() + markdown + this.getsuffixPrompt();

        ChatLanguageModel ollama = OllamaChatModel.builder()
                .baseUrl(ENDPOINT)
                .modelName("llama3.2")
                .build();

        String response = ollama.generate(fullPrompt);
        String questionValueFromOllama = parseQuestionValue(response);
        String answersFromGemini = parseAnswersToJson(response);
        JSONObject jsonResponse = new JSONObject()
                .put("value", questionValueFromOllama)
                .put("answers", new JSONArray(answersFromGemini));


        return jsonResponse.toString();
    }


}
