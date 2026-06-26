package DTO;

import model.Category;
import model.Quizz;

import java.util.HashSet;
import java.util.Set;
import java.util.stream.Collectors;

public class QuizzDTO {
    private int id;
    private String name;
    private Set<QuestionDTO> questions = new HashSet<>();
    private Set<GroupDTO> groups = new HashSet<>();
    private Category category;

    public QuizzDTO(Quizz quizz, Set<GroupDTO> groups) {
        this.id = (int) quizz.getId();
        this.name = quizz.getName();
        this.questions = quizz.getQuestions().stream()
                .map(QuestionDTO::new) 
                .collect(Collectors.toSet());
        this.category = quizz.getCategory();
        this.groups = groups;
    }

    public static QuizzDTO fromQuizz(Quizz quizz) {
        Set<GroupDTO> groupDTOS = quizz.getGroups().stream()
                .map(GroupDTO::fromGroup)
                .collect(Collectors.toSet());

        return new QuizzDTO(quizz, groupDTOS);
    }

    // Getters et setters
    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public Set<QuestionDTO> getQuestions() {
        return questions;
    }

    public void setQuestions(Set<QuestionDTO> questions) {
        this.questions = questions;
    }

    public Set<GroupDTO> getGroups() {
        return groups;
    }

    public void setGroups(Set<GroupDTO> groups) {
        this.groups = groups;
    }

    public Category getCategory() {
        return category;
    }

    public void setCategory(Category category) {
        this.category = category;
    }
}
