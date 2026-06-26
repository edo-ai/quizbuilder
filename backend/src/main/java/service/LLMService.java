package service;

import jakarta.annotation.PostConstruct;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.inject.Inject;
import jakarta.transaction.Transactional;
import model.LLM;
import repository.LLMRepository;

@ApplicationScoped
public class LLMService {

    @Inject
    LLMRepository repository;

    @PostConstruct
    public void init() {
        System.out.println("Initializing LLM..."); // Vérifier que cette ligne s'affiche
        insertDefaultLLM(); // Appeler une méthode transactionnelle
    }

    @Transactional
    void insertDefaultLLM() {
        if (repository.findById(1L) == null) {
            LLM llm = new LLM();
            repository.persist(llm);
            System.out.println("Inserted default LLM: " + llm.getModel());
        }
    }

    public LLM getLLM() {
        return repository.findById(1L);
    }

    @Transactional
    public void updateModel(String newModel) {
        LLM llm = repository.findById(1L);
        if (llm == null) {
            llm = new LLM();
        }
        llm.setModel(newModel);
        repository.persist(llm);
    }
}
