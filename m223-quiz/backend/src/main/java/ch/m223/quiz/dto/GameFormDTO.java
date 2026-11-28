public record GameFormDTO(
        @NotEmpty(message = "Ein Spiel braucht mindestens eine Antwort.")
        List<@Valid AnswerFormDTO> answers) {
}