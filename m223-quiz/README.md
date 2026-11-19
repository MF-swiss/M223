# WissensQuiz für mehrere Benutzer

Die Quiz-App aus den Modulen 294 und 295 als Startpunkt für Modul 223. Ein Repository mit zwei Teilen:

| Ordner | Was | Öffnen mit |
|---|---|---|
| `backend` | Spring Boot 4.1 mit Java 25, PostgreSQL, Swagger UI | IntelliJ IDEA |
| `frontend` | React mit Vite | VS Code |

`docker-compose.yml` im Hauptordner startet die Datenbank.

## Starten

1. Docker Desktop läuft. Im Hauptordner `docker compose up -d` startet den Container `m223-postgres`.
2. `backend` in IntelliJ öffnen und `QuizBackendApplication` starten. Die API läuft auf http://localhost:8080/api, Swagger UI auf http://localhost:8080/swagger-ui.html.
3. Im Ordner `frontend` einmal `npm install`, dann `npm run dev`. Die App läuft auf http://localhost:5173.

## Prüfen

- Backend: `./mvnw test` im Ordner `backend`, Docker muss laufen.
- Frontend: `npm test` und `npm run lint` im Ordner `frontend`.
- Anfragen von Hand: die Sammlung im Ordner `backend/bruno` mit Bruno öffnen.
