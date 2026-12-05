# Installation

1. Docker Desktop läuft. Im Hauptordner `docker compose up -d` startet den Container `m223-postgres`.
2. Das Passwort der Testbenutzer steht nicht im Repository. Kopiere `backend/secrets.properties.example` nach `backend/secrets.properties` und `backend/bruno/.env.example` nach `backend/bruno/.env` und schreib in beide hinter `=` dasselbe Passwort. Git ignoriert beide Dateien.
3. `backend` in IntelliJ öffnen und `QuizBackendApplication` starten. Die API läuft auf http://localhost:8080/api, Swagger UI auf http://localhost:8080/swagger-ui.html.
4. Im Ordner `frontend` einmal `npm install`, dann `npm run dev`. Die App läuft auf http://localhost:5173.

## Testbenutzer

In einer leeren Datenbank legt das Backend beim Start drei Testbenutzer an, alle mit dem Passwort aus `backend/secrets.properties`:

- `admin` mit der Rolle `ADMIN`
- `lea` mit der Rolle `PLAYER`
- `noah` mit der Rolle `PLAYER`

Fehlt die Datei `backend/secrets.properties`, bricht der Start ab mit:

```text
Could not resolve placeholder 'quiz.seed.password'
```

## Prüfen

- Backend: `./mvnw test` im Ordner `backend`
- Docker muss laufen
- `backend/secrets.properties` muss vorhanden sein
- Alle Tests müssen erfolgreich durchlaufen