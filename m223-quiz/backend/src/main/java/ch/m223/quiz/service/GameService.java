package ch.m223.quiz.service;

import ch.m223.quiz.dto.AnswerFormDTO;
import ch.m223.quiz.dto.GameDTO;
import ch.m223.quiz.dto.GameFormDTO;
import ch.m223.quiz.exception.QuestionNotFoundException;
import ch.m223.quiz.model.AppUser;
import ch.m223.quiz.model.GameAnswer;
import ch.m223.quiz.model.GameSession;
import ch.m223.quiz.model.PlayerStats;
import ch.m223.quiz.model.Question;
import ch.m223.quiz.repository.AppUserRepository;
import ch.m223.quiz.repository.GameAnswerRepository;
import ch.m223.quiz.repository.GameSessionRepository;
import ch.m223.quiz.repository.PlayerStatsRepository;
import ch.m223.quiz.repository.QuestionRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;

@Service
public class GameService {

    private final GameSessionRepository gameSessionRepository;
    private final GameAnswerRepository gameAnswerRepository;
    private final PlayerStatsRepository playerStatsRepository;
    private final QuestionRepository questionRepository;
    private final AppUserRepository appUserRepository;

    public GameService(GameSessionRepository gameSessionRepository, GameAnswerRepository gameAnswerRepository,
                       PlayerStatsRepository playerStatsRepository, QuestionRepository questionRepository,
                       AppUserRepository appUserRepository) {
        this.gameSessionRepository = gameSessionRepository;
        this.gameAnswerRepository = gameAnswerRepository;
        this.playerStatsRepository = playerStatsRepository;
        this.questionRepository = questionRepository;
        this.appUserRepository = appUserRepository;
    }

        /**
     * Speichert ein gespieltes Quiz in einer einzigen Transaktion.
     * Zusammen gelingen drei Schritte: die Spielrunde, pro Antwort eine GameAnswer
     * und die Statistik der Person. Die Punkte rechnet der Server aus den Fragen.
     * Gibt es eine Frage nicht, wirft die Methode QuestionNotFoundException.
     * Weil sie eine RuntimeException ist, rollt Spring alles zurück,
     * und von dieser Spielrunde bleibt nichts in der Datenbank.
     *
     * @param form     die gewählten Antworten aus dem Browser, ohne Punkte
     * @param username der Name aus dem Token
     * @return die gespeicherte Spielrunde mit den Punkten des Servers
     */
    @Transactional
    public GameDTO saveGame(GameFormDTO form, String username) {
        
        public GameDTO saveGame(GameFormDTO form, String username) {
        AppUser player = appUserRepository.findByUsername(username).orElseThrow();
        GameSession game = gameSessionRepository.save(new GameSession(player, Instant.now()));

        int score = 0;
        for (AnswerFormDTO answer : form.answers()) {
            Question question = questionRepository.findById(answer.questionId())
                    .orElseThrow(() -> new QuestionNotFoundException(answer.questionId()));
            boolean correct = question.getCorrect().equals(answer.chosen());
            if (correct) {
                score = score + 1;
            }
            gameAnswerRepository.save(new GameAnswer(game, question, answer.chosen(), correct));
        }

        game.setScore(score);
        game.setTotal(form.answers().size());
        gameSessionRepository.save(game);

        updateStats(player, score);
        return toDTO(game);
    }

    private void updateStats(AppUser player, int score) {
        PlayerStats stats = playerStatsRepository.findByPlayer(player)
                .orElseGet(() -> new PlayerStats(player));
        stats.addGame(score);
        playerStatsRepository.save(stats);
    }

    private GameDTO toDTO(GameSession game) {
        return new GameDTO(game.getId(), game.getPlayedAt(), game.getScore(), game.getTotal());
    }
}