package service;

import DTO.QuizzDTO;
import DTO.UpdateGroupDTO;
import DTO.UpdateQuizzDTO;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.inject.Inject;
import jakarta.transaction.Transactional;
import model.*;
import repository.GroupRepository;
import repository.QuestionRepository;
import repository.QuizzRepository;

import java.util.ArrayList;
import java.util.List;

@ApplicationScoped
public class QuizzService {
    @Inject
    QuizzRepository quizzRepository;
    @Inject
    GroupRepository groupRepository;
    @Inject
    QuestionRepository questionRepository;

    public List<QuizzDTO> getAllQuizzes(){
        List<Quizz> quizzes = quizzRepository.findAll().stream().toList();
        List<QuizzDTO> quizzDTOS = new ArrayList<>();
        for(Quizz quizz : quizzes) {
            quizzDTOS.add(QuizzDTO.fromQuizz(quizz));
        }

        return quizzDTOS;
    }

    public List<QuizzDTO> getAllQuizzesByGroup(Long id){
        List<Quizz> quizzes = quizzRepository.findByGroupId(id);
        List<QuizzDTO> quizzDTOS = new ArrayList<>();
        for(Quizz quizz : quizzes) {
            quizzDTOS.add(QuizzDTO.fromQuizz(quizz));
        }

        return quizzDTOS;
    }

    public List<QuizzDTO> getAllQuizzesByUser(Long id){
        List<Quizz> quizzes = quizzRepository.findByUserId(id);
        List<QuizzDTO> quizzDTOS = new ArrayList<>();
        for(Quizz quizz : quizzes) {
            quizzDTOS.add(QuizzDTO.fromQuizz(quizz));
        }

        return quizzDTOS;
    }

    public QuizzDTO getQuizzById(Long id){
        Quizz quizz = quizzRepository.findById(id);
        if(quizz == null) {
            throw new RuntimeException("Quizz with id " + id + " not found");
        }

        QuizzDTO quizzDTO = QuizzDTO.fromQuizz(quizz);

        return quizzDTO;
    }

    @Transactional
    public void create (Quizz quizz){
        for (Question question : quizz.getQuestions()) {
            question.setQuizz(quizz);
            for (Answer answer : question.getAnswers()) {
                answer.setQuestion(question);
            }
        }
        quizzRepository.persist(quizz);
    }

    @Transactional
    public void deleteQuizz(Long id) {
        Quizz quizz = quizzRepository.findById(id);
        if (quizz == null) {
            throw new RuntimeException("Quizz with id " + id + " not found");
        }

        for (Group group : quizz.getGroups()) {
            group.getQuizzs().remove(quizz);
        }

        quizz.getGroups().clear();
        quizzRepository.delete(quizz);
    }

    @Transactional
    public void update(long quizzId, UpdateQuizzDTO updateRequest) {
        Quizz quizz = quizzRepository.findById(quizzId);
        if (quizz == null) {
            throw new IllegalArgumentException("Quizz with ID " + quizzId + " does not exist");
        }

        if (updateRequest.getName() != null && !updateRequest.getName().isEmpty()) {
            quizz.setName(updateRequest.getName());
        }

        if (updateRequest.getCategory() != null) {
            quizz.setCategory(updateRequest.getCategory());
        }

        if (updateRequest.getGroupsToDelete() != null) {
            for (Long groupId : updateRequest.getGroupsToDelete()) {
                Group group = groupRepository.findById(groupId);
                if (group != null) {
                    quizz.removeGroup(group);
                }
            }
        }

        if (updateRequest.getGroupsToAdd() != null) {
            for (Long groupId : updateRequest.getGroupsToAdd()) {
                Group group = groupRepository.findById(groupId);
                if (group == null) {
                    throw new IllegalArgumentException("Group with ID " + groupId + " does not exist");
                }
                quizz.addGroup(group);
            }
        }

        if (updateRequest.getQuestionsToDelete() != null) {
            for (Long questionId : updateRequest.getQuestionsToDelete()) {
                Question question = questionRepository.findById(questionId);
                if (question != null) {
                    quizz.getQuestions().remove(question);
                    questionRepository.delete(question);
                }
            }
        }

        if(updateRequest.getQuestionsToAdd() != null) {
            for (Question question : updateRequest.getQuestionsToAdd()) {
                question.setQuizz(quizz);
                for (Answer answer : question.getAnswers()) {
                    answer.setQuestion(question);
                }
                quizz.getQuestions().add(question);
            }
        }
    }
}
