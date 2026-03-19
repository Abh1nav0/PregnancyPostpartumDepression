# Backend API Documentation

Base URL: `http://localhost:4000/api`

Endpoints:

- `POST /auth/signup` — body: `{name,email,password,anonymous}` → `{ token, user }`
- `POST /auth/login` — body: `{email,password}` → `{ token, user }`
- `POST /assessments` — auth required. body `{ answers: {...} }` → stores assessment
- `GET /assessments` — auth required. list user assessments
- `POST /mood` — auth required. body `{ mood, score, notes }` → add mood entry
- `GET /mood` — auth required. list mood entries
- `POST /journal` — auth required. body `{ title, content }` → creates journal and calls AI sentiment
- `GET /journal` — list journals
- `POST /prediction/risk` — auth required. forwards to AI service predict endpoint

Auth: Provide header `Authorization: Bearer <token>`
