package ch.m223.quiz.exception;

public class QuestionInUseException
        extends RuntimeException {

    public QuestionInUseException(Long id) {
        super(
            "Frage " + id +
            " wurde schon gespielt, gespeicherte Spielrunden verweisen auf sie."
        );
    }
}

@ExceptionHandler(QuestionInUseException.class)
@ResponseStatus(HttpStatus.CONFLICT)
public ErrorResponse handleQuestionInUse(
        QuestionInUseException exception) {

    return new ErrorResponse(
            409,
            exception.getMessage(),
            Map.of()
    );
}