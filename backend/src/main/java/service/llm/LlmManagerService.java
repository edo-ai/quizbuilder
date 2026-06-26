package service.llm;

import DTO.AnswerDTO;
import org.json.JSONArray;
import org.json.JSONObject;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

public abstract class LlmManagerService {
    private String prefixPromptTemplate =
            "En respectant scrupuleusement le format markdown situé entre les balises <question> suivantes\n" +
                    "<question>\n" +
                    "This is the question ?\n" +
                    "- [ ] First answer\n" +
                    "- [x] Second answer, correct answer\n" +
                    "- [ ] Third answer\n" +
                    "- [ ] Fourth answer\n" +
                    "...) And so on\n" +
                    "</question>\n" +
                    "\n" +
                    "\n" +
                    "Reformule cette question :\n" +
                    "<question>\n";

    private String suffixPromptTemplate =
            "</question>\n" +
                    "\n" +
                    "Reformule la même question en respectant scrupuleusement le format indiqué plus haut.\n" +
                    "Renvoie uniquement la question et les réponses reformulées dans le format que je t'ai indiqué\n" +
                    "Reformule la question ET les réponses\n" +
                    "Là ou les bonnes réponses ne doivent être vraies\n" +
                    "Tu dois spécifier au moins 2 réponses\n";

    protected String getPrefixPrompt() {
        return prefixPromptTemplate;
    }

    protected String getsuffixPrompt() {
        return suffixPromptTemplate;
    }

    protected abstract String sendPrompt(String question, List<AnswerDTO> answers);

    protected String parseQuestionValue(String input) {
        // Remove the <question> and </question> tags
        String cleanInput = input.replace("<question>", "").replace("</question>", "").trim();

        // Split the text into lines
        String[] lines = cleanInput.split("\n");

        // Return the second line, which should be the actual question
        if (lines.length > 1) {
            return lines[0].trim();  // This is the question
        }

        return null;  // In case the format is incorrect
    }

    protected String parseAnswersToJson(String input) {
        // Nettoyer l'input en supprimant les balises <question> et </question>
        String cleanInput = input.replace("<question>", "").replace("</question>", "").trim();

        // Séparer l'input en lignes
        String[] lines = cleanInput.split("\n");

        // Créer un tableau JSON pour contenir les réponses
        JSONArray answersArray = new JSONArray();

        // Parcourir les lignes (sauter la première ligne qui est la question)
        for (int i = 1; i < lines.length; i++) {
            String line = lines[i].trim();

            // Si la ligne commence par "- [" elle représente une option de réponse
            if (line.startsWith("- [")) {
                // Vérifier si la réponse est correcte (présence de [x])
                boolean isCorrect = line.contains("[x]");

                // Extraire la valeur de la réponse (après "- [ ]" ou "- [x] ")
                String answerValue = line.substring(line.indexOf("]") + 1).trim();

                // Créer un objet JSON pour chaque réponse et ajouter à l'array
                JSONObject answerJson = new JSONObject()
                        .put("value", answerValue)
                        .put("correct", isCorrect);

                answersArray.put(answerJson);
            }
        }

        // Retourner la chaîne JSON
        return answersArray.toString();
    }

    protected String makeQuestionForPrompt(String questionName, HashMap<String, Boolean> answers) {
        StringBuilder questionBuilder = new StringBuilder();
        questionBuilder.append(questionName).append("\n");

        // Iterate over each answer in the hashmap
        for (Map.Entry<String, Boolean> entry : answers.entrySet()) {
            String answer = entry.getKey();
            boolean isCorrect = entry.getValue();

            // If the answer is correct, mark it with [x], otherwise [ ]
            questionBuilder.append("- [");
            if (isCorrect) {
                questionBuilder.append("x]");
            } else {
                questionBuilder.append(" ]");
            }
            questionBuilder.append(" ")
                    .append(answer)
                    .append("\n");
        }

        return questionBuilder.toString();
    }
}
