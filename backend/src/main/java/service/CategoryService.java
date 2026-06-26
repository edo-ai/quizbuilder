package service;

import jakarta.enterprise.context.ApplicationScoped;
import jakarta.inject.Inject;
import jakarta.transaction.Transactional;
import model.Category;
import repository.CategoryRepository;

import java.util.List;

@ApplicationScoped
public class CategoryService {
    @Inject
    CategoryRepository categoryRepository;

    public List<Category> getAll() {
        return categoryRepository.findAll().stream().toList();
    }

    @Transactional
    public void create(Category category) {
        categoryRepository.persist(category);
    }
}
