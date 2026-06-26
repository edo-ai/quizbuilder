package service.llm;

import DTO.AnswerDTO;
import dev.langchain4j.model.chat.ChatLanguageModel;
import dev.langchain4j.model.googleai.GoogleAiGeminiChatModel;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.inject.Inject;
import org.eclipse.microprofile.config.inject.ConfigProperty;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.json.JSONArray;
import org.json.JSONObject;
import service.QuestionService;

@ApplicationScoped
public class GeminiService extends LlmManagerService {

    @Inject
    QuestionService questionService;

    @ConfigProperty(name = "gemini_api_key")
    String apiKey;

    public String sendPrompt(String question, List<AnswerDTO> answers) {
        HashMap<String, Boolean> answersMap = new HashMap<String, Boolean>();
        for(AnswerDTO answer : answers) {
            answersMap.put(answer.getValue(), answer.getCorrect());
        }

        String markdown = makeQuestionForPrompt(question, answersMap);
        String fullPrompt = this.getPrefixPrompt() + markdown + this.getsuffixPrompt();

        ChatLanguageModel gemini = GoogleAiGeminiChatModel.builder()
                .apiKey(apiKey)
                .modelName("gemini-1.5-flash")
                .build();

        String response = gemini.generate(fullPrompt);

        String questionValueFromGemini = parseQuestionValue(response);
//        System.out.println("----Question-----");
//        System.out.println(questionValueFromGemini);
//        System.out.println("------Réponses---");
        String answersFromGemini = parseAnswersToJson(response);
//        System.out.println(answersFromGemini);

        JSONObject jsonResponse = new JSONObject()
                .put("value", questionValueFromGemini)
                .put("answers", new JSONArray(answersFromGemini));
//        System.out.println("------json---");

//        System.out.println(jsonResponse);
        return jsonResponse.toString();
    }






}



