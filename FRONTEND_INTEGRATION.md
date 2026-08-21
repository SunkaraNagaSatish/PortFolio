# Satish AI — React Frontend Integration Specification

This document is for integrating your existing React.js portfolio with the **Satish AI FastAPI Backend**.

---

## 1. Overview & Setup

The backend runs locally at:

```text
http://localhost:8000
```

Set your frontend environment variable:

```env
# React (Create React App):
REACT_APP_BACKEND_URL=http://localhost:8000

# React (Vite):
VITE_BACKEND_URL=http://localhost:8000
```

---

## 2. Available Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/health` | Backend status check |
| `POST` | `/api/chat` | Main Satish AI chat endpoint (Supports JSON & SSE Streaming) |
| `POST` | `/api/availability` | Direct calendar availability lookup |

---

## 3. Endpoint Specifications

### A. Health Check
`GET /health`

**Response**:
```json
{
  "status": "ok",
  "service": "satish-ai-backend"
}
```

---

### B. Satish AI Chat Endpoint
`POST /api/chat`

#### Request Payload
```json
{
  "message": "Is Satish available tomorrow afternoon?",
  "conversation": [
    { "role": "user", "content": "Hi Satish AI" },
    { "role": "model", "content": "Hello! How can I assist you with Satish's portfolio today?" }
  ],
  "stream": false
}
```

- `message` *(string, required)*: The user's query.
- `conversation` *(array, optional)*: List of prior messages formatted as `{ "role": "user" | "model", "content": "string" }`.
- `stream` *(boolean, optional, default: true)*: Set to `false` for standard JSON response, or `true` for SSE streaming.

---

#### Response Option 1: Standard JSON (`stream: false`)

**HTTP Status**: `200 OK`

```json
{
  "answer": "Satish has two 30-minute openings tomorrow afternoon:\n\n🟢 2:00–2:30 PM IST\n🟢 5:00–5:30 PM IST",
  "tool_activity": [
    {
      "type": "thinking",
      "status": "Analyzing request..."
    },
    {
      "type": "tool_call",
      "name": "get_availability",
      "args": {
        "date": "2026-08-21",
        "start_time": "13:00",
        "end_time": "17:00"
      }
    },
    {
      "type": "tool_result",
      "name": "get_availability",
      "result": {
        "date": "2026-08-21",
        "timezone": "Asia/Kolkata",
        "available_slots": [
          { "start": "14:00", "end": "14:30" },
          { "start": "17:00", "end": "17:30" }
        ]
      }
    }
  ]
}
```

---

#### Response Option 2: SSE Stream (`stream: true`)

**Header**: `Content-Type: text/event-stream`

The backend streams Server-Sent Events (SSE). Each chunk is prefixed with `data: `:

1. **Thinking Event**:
   ```text
   data: {"type": "thinking", "status": "Analyzing request..."}
   ```

2. **Tool Call Event** (Triggered when AI calls a tool like calendar search):
   ```text
   data: {"type": "tool_call", "name": "get_availability", "args": {"date": "2026-08-21"}}
   ```

3. **Tool Result Event**:
   ```text
   data: {"type": "tool_result", "name": "get_availability", "result": {"available_slots": [...]}}
   ```

4. **Final Response Event**:
   ```text
   data: {"type": "final_response", "content": "Satish has availability tomorrow..."}
   ```

---

### C. Availability API Endpoint
`POST /api/availability`

#### Request Payload
```json
{
  "date": "2026-08-21",
  "start_time": "13:00",
  "end_time": "17:00",
  "duration_minutes": 30
}
```

#### Response (`200 OK`)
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

## 4. React Code Snippets

### Option A: Simple Standard Fetch (Non-streaming)

```javascript
const API_BASE_URL = process.env.REACT_APP_BACKEND_URL || "http://localhost:8000";

export async function sendChatMessage(userMessage, conversationHistory = []) {
  try {
    const response = await fetch(`${API_BASE_URL}/api/chat`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: userMessage,
        conversation: conversationHistory,
        stream: false,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error?.message || "Failed to communicate with Satish AI");
    }

    const data = await response.json();
    // Returns: { answer: "...", tool_activity: [...] }
    return data;
  } catch (error) {
    console.error("Satish AI Chat Error:", error);
    throw error;
  }
}
```

---

### Option B: SSE Streaming Fetch (Showing Live Tool Activity)

This handles live events (`thinking`, `tool_call`, `final_response`) to update your UI dynamically (e.g. displaying *"🧠 Checking calendar..."*):

```javascript
const API_BASE_URL = process.env.REACT_APP_BACKEND_URL || "http://localhost:8000";

export async function streamChatMessage(userMessage, conversationHistory, onEvent) {
  const response = await fetch(`${API_BASE_URL}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      message: userMessage,
      conversation: conversationHistory,
      stream: true,
    }),
  });

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split("\n\n");
    buffer = lines.pop(); // Keep unfinished line in buffer

    for (const line of lines) {
      if (line.startswith("data: ")) {
        try {
          const event = JSON.parse(line.replace("data: ", ""));
          onEvent(event); // Triggers callbacks: event.type can be 'thinking', 'tool_call', 'tool_result', 'final_response'
        } catch (e) {
          console.error("SSE parse error", e);
        }
      }
    }
  }
}
```

---

### Option C: Availability Lookup Function

```javascript
export async function checkAvailability(date, startTime = "09:00", endTime = "18:00", durationMinutes = 30) {
  const response = await fetch(`${API_BASE_URL}/api/availability`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      date,
      start_time: startTime,
      end_time: endTime,
      duration_minutes: durationMinutes,
    }),
  });

  if (!response.ok) {
    throw new Error("Availability query failed");
  }

  return await response.json();
}
```

---

## 5. UI Tool Activity Indicators (Optional Visual Enhancement)

You can render visual badges when tool activity is returned:

| Tool Event | UI Label Example | Icon |
| :--- | :--- | :--- |
| `thinking` | *"Understanding query..."* | 🧠 |
| `tool_call` (`get_availability`) | *"Checking Satish's Google Calendar..."* | 📅 |
| `tool_call` (`get_project_details`) | *"Fetching TalentAI specs..."* | 🔧 |
| `tool_call` (`get_skills`) | *"Retrieving technical stack..."* | 💻 |
| `final_response` | Final AI Answer text | 💬 |

---

## 6. Error Handling

Structured error responses returned by the backend:

```json
{
  "error": {
    "code": "RATE_LIMITED" | "INVALID_REQUEST" | "CALENDAR_UNAVAILABLE" | "INTERNAL_ERROR",
    "message": "Human-readable error explanation."
  }
}
```
