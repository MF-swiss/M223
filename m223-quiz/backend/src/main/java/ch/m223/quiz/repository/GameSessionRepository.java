package ch.m223.quiz.repository;

import ch.m223.quiz.model.GameSession;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface GameSessionRepository
        extends JpaRepository<GameSession, Long> {

    List<GameSession> findByPlayerUsernameOrderByPlayedAtDesc(
            String username);
}
