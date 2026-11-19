package ch.m223.quiz.config;

import ch.m223.quiz.model.Category;
import ch.m223.quiz.model.Question;
import ch.m223.quiz.repository.CategoryRepository;
import ch.m223.quiz.repository.QuestionRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class DataSeeder implements CommandLineRunner {

    private final CategoryRepository categoryRepository;
    private final QuestionRepository questionRepository;

    public DataSeeder(CategoryRepository categoryRepository, QuestionRepository questionRepository) {
        this.categoryRepository = categoryRepository;
        this.questionRepository = questionRepository;
    }

    @Override
    public void run(String... args) {
        if (categoryRepository.count() == 0) {
            Category technik = categoryRepository.save(new Category("Technik"));
            Category sport = categoryRepository.save(new Category("Sport"));
            Category geografie = categoryRepository.save(new Category("Geografie"));
            questionRepository.saveAll(List.of(
                    new Question(technik, "Welche Sprache versteht jeder Browser?",
                            List.of("Java", "JavaScript", "Python", "C#"), "JavaScript"),
                    new Question(sport, "Wie viele Spieler stehen bei einem Eishockeyteam auf dem Eis?",
                            List.of("5", "6", "7", "11"), "6"),
                    new Question(geografie, "Welcher Kanton ist der grösste der Schweiz?",
                            List.of("Bern", "Wallis", "Graubünden", "Zürich"), "Graubünden")));
        }
    }
}
