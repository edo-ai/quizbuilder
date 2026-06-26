package model;

import jakarta.persistence.*;

@Entity
@Table(name = "llm")
public class LLM {
    @Id
    private Long id = 1L;

    private String model = "gemini";

    public long getId() {
        return id;
    }

    public String getModel() {
        return model;
    }

    public void setModel(String model) {
        this.model = model;
    }
}
