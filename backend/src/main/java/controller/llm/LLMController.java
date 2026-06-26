package controller.llm;

import DTO.AnswerDTO;
import DTO.LlmVersionDTO;
import DTO.QuestionToRegenerateDTO;
import jakarta.inject.Inject;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import model.LLM;
import service.LLMService;
import service.llm.GeminiService;
import service.llm.OllamaService;

import java.util.List;

@Path("llm")
public class LLMController {
    @Inject
    GeminiService geminiService;

    @Inject
    LLMService llmService;

    @Inject
    OllamaService ollamaService;

    @GET
    @Path("get-llm")
    public Response getLlm() {
        String response = "gemini"; // TO DO
        return Response.ok(response).build();
    }

    @POST
    @Path("ollama")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response promptOllama(QuestionToRegenerateDTO questionToRegenerate) {
        String question = questionToRegenerate.getTitle();
        List<AnswerDTO> answers = questionToRegenerate.getAnswers();
        String response = ollamaService.sendPrompt(question, answers);

        return Response.ok(response).build();
    }

    @POST
    @Path("gemini")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response promptGemini(QuestionToRegenerateDTO questionToRegenerate) {
        String question = questionToRegenerate.getTitle();
        List<AnswerDTO> answers = questionToRegenerate.getAnswers();
        String response = geminiService.sendPrompt(question, answers);

        return Response.ok(response).build();
    }

    @GET
    @Path("model")
    public LLM getModel() {
        return llmService.getLLM();
    }

    @PUT
    @Path("model")
    @Consumes(MediaType.APPLICATION_JSON)
    public Response updateModel(LlmVersionDTO body) {
        llmService.updateModel(body.getModel());
        return Response.ok().build();
    }
}
