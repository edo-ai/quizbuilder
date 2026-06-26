package service;

import jakarta.enterprise.context.ApplicationScoped;
import jakarta.inject.Inject;
import model.Question;
import repository.QuestionRepository;

@ApplicationScoped
public class QuestionService {

    @Inject
    QuestionRepository questionRepository;

    public Question getQuestionById(long id) {
        return questionRepository.findById(id);
    }
}
