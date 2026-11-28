package ch.m223.quiz.repository;

import ch.m223.quiz.model.AppUser;
import ch.m223.quiz.model.PlayerStats;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface PlayerStatsRepository extends JpaRepository<PlayerStats, Long> {

    Optional<PlayerStats> findByPlayer(AppUser player);
}