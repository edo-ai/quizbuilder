package DTO;

import model.Answer;

public class AnswerDTO {
    private long id;
    private String value;
    private Boolean isCorrect = false;

    public AnswerDTO() {}

    public AnswerDTO(Answer answer) {
        this.id = answer.getId();
        this.value = answer.getValue();
        this.isCorrect = answer.getIsCorrect();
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

    public Boolean getCorrect() {
        return isCorrect;
    }

    public void setCorrect(Boolean correct) {
        isCorrect = correct;
    }
}
