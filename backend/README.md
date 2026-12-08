# Satish AI — Backend Service

**Satish AI Backend** is a standalone, lightweight Python FastAPI service that powers an AI assistant for Satish's portfolio. It acts as a personal Mini Gemini agent with real function calling and read-only Google Calendar availability integration.

---

## Architecture Overview

```text
                    EXISTING REACT PORTFOLIO
                              │
                              │ HTTP / SSE
                              ▼
                     ┌─────────────────┐
                     │   FastAPI       │
                     │    Backend      │
                     └────────┬────────┘
                              │
                    ┌─────────┴─────────┐
                    │                   │
                    ▼                   ▼
             Gemini API          Google Calendar
                    │                   │
                    ▼                   ▼
          Portfolio Knowledge       FREE/BUSY
                    │                   │
                    └─────────┬─────────┘
                              ▼
                         Gemini Response
                              │
                              ▼
                    Existing React UI
```

---

## Core Capabilities

- **Portfolio Knowledge Base**: Pure Python structured local data (`profile.py`, `skills.py`, `experience.py`, `projects.py`, `current_work.py`). Zero database/vector DB dependencies.
- **Gemini Function Calling**:
  - `search_portfolio(query)`
  - `get_project_details(project_name)`
  - `get_experience(query)`
  - `get_skills(category)`
  - `get_availability(date, start_time, end_time, duration_minutes)`
- **Google Calendar Integration**: Read-only availability calculations in `Asia/Kolkata` (IST) timezone.
- **Strict Privacy Protection**: Completely filters out event titles, summaries, descriptions, attendee emails, and meeting locations. Only `FREE` / `BUSY` time ranges are processed.
- **Security & Performance**: In-memory IP sliding-window rate limiting, restricted CORS, server-side secret isolation.

---

## Requirements

- Python 3.11+
- Google Gemini API Key
- (Optional) Google OAuth 2.0 Credentials & Refresh Token for live Google Calendar sync

---

## Quick Start / Installation

1. **Clone or navigate to the backend directory**:
   ```bash
   cd "Portfolio Backend"
   ```

2. **Create and activate a virtual environment**:
   ```bash
   python -m venv venv
   # On Windows (PowerShell):
   .\venv\Scripts\Activate.ps1
   # On macOS/Linux:
   source venv/bin/activate
   ```

3. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

4. **Configure environment variables**:
   Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
   Fill in your `GEMINI_API_KEY` and Google Calendar credentials.

5. **Run locally**:
   ```bash
   python run.py
   # Or using uvicorn directly:
   uvicorn app.main:app --reload --port 8000
   ```

6. **Interactive Documentation**:
   Access Swagger UI at `http://localhost:8000/docs` or ReDoc at `http://localhost:8000/redoc`.

---

## Environment Variables (.env)

| Variable | Description | Default |
| :--- | :--- | :--- |
| `GEMINI_API_KEY` | Google Gemini API key | `""` |
| `GOOGLE_CLIENT_ID` | Google OAuth 2.0 Client ID | `""` |
| `GOOGLE_CLIENT_SECRET` | Google OAuth 2.0 Client Secret | `""` |
| `GOOGLE_REFRESH_TOKEN` | OAuth 2.0 Refresh Token with Calendar read-only access | `""` |
| `GOOGLE_CALENDAR_ID` | Target Calendar ID | `primary` |
| `FRONTEND_ORIGIN` | Allowed React Frontend Origin for CORS | `http://localhost:3000` |

---

## Google OAuth & Calendar Setup Guide

To connect live Google Calendar availability:

1. **Google Cloud Console**:
   - Go to [Google Cloud Console](https://console.cloud.google.com/).
   - Create a new project named `Satish AI Calendar`.

2. **Enable Calendar API**:
   - Navigate to **APIs & Services > Library**.
   - Search for **Google Calendar API** and click **Enable**.

3. **Configure OAuth Consent Screen**:
   - Go to **APIs & Services > OAuth consent screen**.
   - Select **User Type: External** (or Internal if using Workspace).
   - Add scope: `https://www.googleapis.com/auth/calendar.readonly`.
   - Add your Gmail as a Test User.

4. **Create Credentials**:
   - Go to **APIs & Services > Credentials > Create Credentials > OAuth client ID**.
   - Application type: **Web application** (or Desktop app).
   - Authorized Redirect URIs: `https://developers.google.com/oauthplayground` (if generating refresh token via playground).

5. **Generate Refresh Token**:
   - Open [Google OAuth 2.0 Playground](https://developers.google.com/oauthplayground).
   - Click gear icon (top right) -> Check **Use your own OAuth credentials** -> Paste `Client ID` & `Client Secret`.
   - In left panel, scroll to **Google Calendar API v3** -> Select `https://www.googleapis.com/auth/calendar.readonly`.
   - Click **Authorize APIs** and sign in with your Google account.
   - Click **Exchange authorization code for tokens**.
   - Copy the generated `refresh_token`.

6. **Update `.env`**:
   ```env
   GOOGLE_CLIENT_ID=your_client_id.apps.googleusercontent.com
   GOOGLE_CLIENT_SECRET=your_client_secret
   GOOGLE_REFRESH_TOKEN=1//0g...your_refresh_token
   GOOGLE_CALENDAR_ID=primary
   ```

---

## API Endpoints Reference

### 1. Health Check
`GET /health`
```json
{
  "status": "ok",
  "service": "satish-ai-backend"
}
```

### 2. AI Chat Endpoint
`POST /api/chat`

**Request Body**:
```json
{
  "message": "Is Satish available tomorrow afternoon?",
  "conversation": [
    { "role": "user", "content": "Hi Satish AI" },
    { "role": "model", "content": "Hello! How can I assist you with Satish's portfolio today?" }
  ],
  "stream": true
}
```

**SSE Event Stream Response**:
```text
data: {"type": "thinking", "status": "Analyzing request..."}

data: {"type": "tool_call", "name": "get_availability", "args": {"date": "2026-08-21", "start_time": "13:00", "end_time": "17:00"}}

data: {"type": "tool_result", "name": "get_availability", "result": {"date": "2026-08-21", "timezone": "Asia/Kolkata", "available_slots": [{"start": "14:00", "end": "14:30"}]}}

data: {"type": "final_response", "content": "Satish has availability tomorrow afternoon:\n\n🟢 2:00–2:30 PM IST"}
```

### 3. Direct Availability Endpoint
`POST /api/availability`

**Request Body**:
```json
{
  "date": "2026-08-21",
  "start_time": "13:00",
  "end_time": "17:00",
  "duration_minutes": 30
}
```

**Response**:
```json
{
  "date": "2026-08-21",
  "timezone": "Asia/Kolkata",
  "window": {
    "start": "13:00",
    "end": "17:00"
  },
  "slot_duration_minutes": 30,
  "available_slots": [
    {
      "start": "14:00",
      "end": "14:30"
    },
    {
      "start": "16:00",
      "end": "16:30"
    }
  ]
}
```

---

## Existing React Frontend Integration

In your React frontend, invoke the backend without importing any AI SDKs or secret keys:

```javascript
// Example API fetch in React component
const BACKEND_URL = process.env.REACT_APP_BACKEND_URL || "http://localhost:8000";

export async function askSatishAI(message, conversationHistory = []) {
  const response = await fetch(`${BACKEND_URL}/api/chat`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      message,
      conversation: conversationHistory,
      stream: false, // Set to true if handling SSE stream
    }),
  });

  if (!response.ok) {
    throw new Error("Failed to get response from Satish AI backend");
  }

  const data = await response.json();
  return data; // { answer: "...", tool_activity: [...] }
}
```

---

## Running Tests

Execute pytest suite:
```bash
pytest
```

Tests verify:
- Health check returns 200 OK
- Non-streaming chat response formatting
- Availability calculation logic
- Calendar Privacy: verifies 100% removal of private titles, emails, locations, and notes.
