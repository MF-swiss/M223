public interface GameAnswerRepository
        extends JpaRepository<GameAnswer, Long> {

    boolean existsByQuestionId(Long questionId);
}