package DTO;

import model.Question;

import java.util.Set;
import java.util.stream.Collectors;

public class QuestionDTO {
    private long id;
    private String value;
    private Set<AnswerDTO> answers;

    public QuestionDTO(Question question) {
        this.id = question.getId();
        this.value = question.getValue();
        this.answers = question.getAnswers().stream()
                .map(AnswerDTO::new)
                .collect(Collectors.toSet());
    }

    // Getters et setters
    public long getId() {
        return id;
    }

    public void setId(long id) {
        this.id = id;
    }

    public String getValue() {
        return value;
    }

    public void setValue(String value) {
        this.value = value;
    }

    public Set<AnswerDTO> getAnswers() {
        return answers;
    }

    public void setAnswers(Set<AnswerDTO> answers) {
        this.answers = answers;
    }
}
