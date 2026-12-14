const PRIMARY_BASE_URL =
  import.meta.env.VITE_BACKEND_URL || 'http://localhost:8000';

const FALLBACK_URLS = [
  PRIMARY_BASE_URL,
  '', // Relative URL via Vite proxy
  'http://127.0.0.1:8000',
  'http://localhost:8000',
];

/**
 * Resilient fetch helper that tries target URLs in order if network/CORS fails
 */
async function resilientFetch(endpointPath, options = {}) {
  let lastError = null;

  // De-duplicate endpoints
  const targets = Array.from(
    new Set(
      FALLBACK_URLS.map((base) =>
        base ? `${base.replace(/\/$/, '')}${endpointPath}` : endpointPath
      )
    )
  );

  for (const url of targets) {
    try {
      const res = await fetch(url, options);
      return res;
    } catch (err) {
      lastError = err;
      if (err.name === 'AbortError') throw err; // Don't retry if manually aborted
    }
  }

  throw lastError || new TypeError('Failed to fetch from all backend endpoints');
}

/**
 * Health check endpoint ping
 * GET /health
 */
export async function checkHealth() {
  try {
    const response = await resilientFetch('/health', {
      method: 'GET',
      headers: { Accept: 'application/json' },
    });
    if (!response.ok) return { status: 'error' };
    return await response.json();
  } catch (error) {
    console.warn('Satish AI Health Check failed:', error.message);
    return { status: 'offline', error: error.message };
  }
}

/**
 * SSE Stream Satish AI Chat message
 * POST /api/chat (stream: true)
 *
 * @param {string} userMessage
 * @param {Array<{role: string, content: string}>} conversationHistory
 * @param {(event: {type: string, [key: string]: any}) => void} onEvent
 * @param {AbortSignal} [signal]
 */
export async function streamChatMessage(
  userMessage,
  conversationHistory = [],
  onEvent,
  signal
) {
  try {
    const response = await resilientFetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'text/event-stream',
      },
      body: JSON.stringify({
        message: userMessage,
        conversation: conversationHistory,
        stream: true,
      }),
      signal,
    });

    if (!response.ok) {
      let errorMsg = 'Failed to communicate with Satish AI';
      try {
        const errorData = await response.json();
        errorMsg = errorData.error?.message || errorMsg;
      } catch {
        // Fallback text error
      }
      throw new Error(errorMsg);
    }

    if (!response.body) {
      throw new Error('ReadableStream not supported by browser');
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder('utf-8');
    let buffer = '';

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const blocks = buffer.split('\n\n');
      buffer = blocks.pop() || '';

      for (const block of blocks) {
        const lines = block.split('\n');
        for (const line of lines) {
          const trimmed = line.trim();
          if (trimmed.startsWith('data:')) {
            const jsonStr = trimmed.slice(5).trim();
            if (!jsonStr) continue;
            try {
              const eventData = JSON.parse(jsonStr);
              onEvent(eventData);
            } catch (e) {
              console.error('SSE JSON parse error:', e, jsonStr);
            }
          }
        }
      }
    }

    if (buffer.trim().startsWith('data:')) {
      const jsonStr = buffer.trim().slice(5).trim();
      if (jsonStr) {
        try {
          const eventData = JSON.parse(jsonStr);
          onEvent(eventData);
        } catch {
          // Ignore incomplete tail
        }
      }
    }
  } catch (error) {
    if (error.name === 'AbortError') {
      console.log('Stream request aborted');
      return;
    }
    console.error('Satish AI Stream Error:', error);
    onEvent({
      type: 'error',
      message: error.message || 'Connection error. Please ensure backend is running.',
    });
  }
}

/**
 * Standard JSON Satish AI Chat message (Fallback non-streaming)
 * POST /api/chat (stream: false)
 */
export async function sendChatMessage(userMessage, conversationHistory = []) {
  const response = await resilientFetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      message: userMessage,
      conversation: conversationHistory,
      stream: false,
    }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(
      errorData.error?.message || 'Failed to communicate with Satish AI'
    );
  }

  return await response.json();
}

/**
 * Record a page visit for the live visitor counter
 * POST /api/visits
 */
export async function recordVisit() {
  try {
    const response = await resilientFetch('/api/visits', { method: 'POST' });
    if (!response.ok) return null;
    return await response.json();
  } catch (error) {
    console.warn('Visit counter unavailable:', error.message);
    return null;
  }
}

/**
 * Direct availability check
 * POST /api/availability
 */
export async function checkAvailability(
  date,
  startTime = '09:00',
  endTime = '18:00',
  durationMinutes = 30
) {
  const response = await resilientFetch('/api/availability', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      date,
      start_time: startTime,
      end_time: endTime,
      duration_minutes: durationMinutes,
    }),
  });

  if (!response.ok) {
    throw new Error('Availability query failed');
  }

  return await response.json();
}
