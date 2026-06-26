package repository;

import io.quarkus.hibernate.orm.panache.PanacheRepository;
import jakarta.enterprise.context.ApplicationScoped;
import model.Question;

@ApplicationScoped
public class QuestionRepository implements PanacheRepository<Question> {
}
