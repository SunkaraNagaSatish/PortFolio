# Satish — Portfolio

Personal portfolio for Naga Satish Sunkara: a React + Three.js frontend paired with a FastAPI backend that powers **Bot**, an AI assistant grounded in the portfolio's own resume, skills, and project data — with real Google Calendar availability lookups.

```
                    REACT FRONTEND (Vite)
                              │
                              │ HTTP / SSE
                              ▼
                     FASTAPI BACKEND
                              │
                    ┌─────────┴─────────┐
                    ▼                   ▼
             Gemini API          Google Calendar
                    │                   │
                    ▼                   ▼
          Portfolio Knowledge       FREE/BUSY
                    └─────────┬─────────┘
                               ▼
                        Gemini Response
```

## Repo Structure

```
PortFolio/
├── frontend/   React 19 + Vite + Three.js — the portfolio site itself
└── backend/    FastAPI — Bot's Gemini agent, portfolio knowledge base, calendar availability
```

## Frontend

Boot-sequence landing, GenAI/projects/metrics sections, a Ctrl+K command palette, a RAG retrieval sandbox demo, and the Bot chat widget.

```bash
cd frontend
npm install
npm run dev      # http://localhost:5173
```

See [frontend/README.md](frontend/README.md).

## Backend

FastAPI service exposing `/health`, `/api/chat` (SSE or JSON, Gemini function calling), and `/api/availability` (privacy-filtered Google Calendar free/busy).

```bash
cd backend
pip install -r requirements.txt
cp .env.example .env   # fill in GEMINI_API_KEY and Google OAuth credentials
python run.py           # http://localhost:8000
```

See [backend/README.md](backend/README.md) for full API reference, environment variables, and Google Calendar OAuth setup.

## Stack

React 19 · Vite · Three.js · FastAPI · Python · Gemini API · Google Calendar API · Okta SSO · Snowflake Cortex AI
