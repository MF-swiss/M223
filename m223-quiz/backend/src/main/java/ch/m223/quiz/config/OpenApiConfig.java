package ch.m223.quiz.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI quizApi() {
        return new OpenAPI()
                .info(new Info()
                        .title("Quiz API")
                        .version("1.0")
                        .description("Fragen und Kategorien für die Quiz-App in Modul 223."));
    }
}
