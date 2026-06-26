package repository;

import io.quarkus.hibernate.orm.panache.PanacheRepository;
import jakarta.enterprise.context.ApplicationScoped;
import model.Group;
import model.Quizz;

import java.util.List;
import java.util.Optional;

@ApplicationScoped
public class QuizzRepository implements PanacheRepository<Quizz> {
    public List<Quizz> findByGroupId(Long groupId) {
        return find("SELECT DISTINCT q FROM Quizz q JOIN q.groups g WHERE g.id = ?1", groupId).list();
    }

    public List<Quizz> findByUserId(Long userId) {
        return find("SELECT DISTINCT q FROM Quizz q " +
                "JOIN q.groups g " +
                "JOIN g.users u " +
                "WHERE u.id = ?1", userId).list();
    }
}
