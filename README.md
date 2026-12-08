# Satish — Portfolio

Personal portfolio for Naga Satish Sunkara: a React + Three.js frontend paired with a FastAPI backend that powers **Bot**, an AI assistant grounded in the portfolio's own resume, skills, and project data — with real Google Calendar availability lookups.

**Live:** [sunkaranagasatish.github.io/PortFolio](https://sunkaranagasatish.github.io/PortFolio/) (frontend on GitHub Pages) · backend on Render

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

## Deployment

- **Frontend → GitHub Pages**: `.github/workflows/deploy-pages.yml` builds `frontend/` and deploys `dist/` on every push to `main` that touches `frontend/**`. One-time setup: repo **Settings → Pages → Build and deployment → Source: GitHub Actions**.
- **Backend → Render**: `render.yaml` at the repo root is a Render Blueprint. On [render.com](https://render.com), **New → Blueprint**, connect this repo, and fill in the secret env vars (`GEMINI_API_KEY`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_REFRESH_TOKEN`) from your local `backend/.env` — Render prompts for these since they're marked `sync: false` and never stored in the repo. Free tier sleeps after 15 min idle; first request after that takes ~30-50s to wake up.
- After the backend is live, make sure `frontend/.env.production`'s `VITE_BACKEND_URL` matches its actual Render URL (Render may append a suffix if the exact name is taken), then push — the Pages workflow rebuilds automatically.

## Stack

React 19 · Vite · Three.js · FastAPI · Python · Gemini API · Google Calendar API · Okta SSO · Snowflake Cortex AI
