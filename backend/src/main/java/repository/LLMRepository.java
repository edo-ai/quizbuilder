package repository;
import jakarta.enterprise.context.ApplicationScoped;
import io.quarkus.hibernate.orm.panache.PanacheRepository;
import model.LLM;

@ApplicationScoped
public class LLMRepository implements PanacheRepository<LLM> {
}