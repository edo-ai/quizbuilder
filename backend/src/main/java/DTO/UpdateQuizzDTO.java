package DTO;

import model.Category;
import model.Question;

import java.util.List;

public class UpdateQuizzDTO {
    private String name;
    private Category category;
    private List<Long> questionsToDelete;
    public List<Question> questionsToAdd;
    public List<Long> groupsToDelete;
    public List<Long> groupsToAdd;

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public Category getCategory() {
        return category;
    }

    public void setCategory(Category category) {
        this.category = category;
    }

    public List<Long> getQuestionsToDelete() {
        return questionsToDelete;
    }

    public void setQuestionsToDelete(List<Long> questionsToDelete) {
        this.questionsToDelete = questionsToDelete;
    }

    public List<Question> getQuestionsToAdd() {
        return questionsToAdd;
    }

    public void setQuestionsToAdd(List<Question> questionsToAdd) {
        this.questionsToAdd = questionsToAdd;
    }

    public List<Long> getGroupsToDelete() {
        return groupsToDelete;
    }

    public void setGroupsToDelete(List<Long> groupsToDelete) {
        this.groupsToDelete = groupsToDelete;
    }

    public List<Long> getGroupsToAdd() {
        return groupsToAdd;
    }

    public void setGroupsToAdd(List<Long> groupsToAdd) {
        this.groupsToAdd = groupsToAdd;
    }
}
