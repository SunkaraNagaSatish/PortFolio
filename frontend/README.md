# Portfolio — Frontend

React 19 + Vite + Three.js frontend for Naga Satish Sunkara's personal portfolio.

## Features

- Terminal-themed boot sequence, telemetry bar, and status indicators
- Hero, GenAI, deploy log, deployments, metrics, and badges sections
- Ctrl+K command palette
- Interactive RAG retrieval sandbox demo
- **Bot** — an AI chat widget that talks to the [backend](../backend) for grounded Q&A about Satish's experience, skills, and projects, plus real-time Google Calendar availability

## Getting Started

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build
npm run lint       # oxlint
```

### Environment

Copy `.env.example` to `.env` and point it at the backend:

```env
VITE_BACKEND_URL=http://localhost:8000
```

If unset, the Bot widget falls back to `http://localhost:8000` automatically.

## Tech

React 19 · Vite · Three.js · Oxlint
