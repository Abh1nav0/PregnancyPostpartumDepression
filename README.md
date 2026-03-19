Postpartum — AI-powered Postpartum Depression Detection & Support

Monorepo with three services:

- `backend` — Node.js + Express REST API, MongoDB (Mongoose), JWT auth
- `ai_service` — FastAPI microservice for NLP sentiment and risk prediction
- `frontend` — Next.js (App Router) + Tailwind UI

Quick start (develop):

1. Start MongoDB (local or Atlas).

2. Backend

```
cd backend
cp .env.example .env
npm install
npm run dev
```

3. AI service

```
cd ai_service
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8001
```

4. Frontend

```
cd frontend
npm install
npm run dev
```

See each folder for more instructions and API docs.
