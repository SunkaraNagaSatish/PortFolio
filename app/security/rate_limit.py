import time
from collections import defaultdict, deque
from fastapi import Request, HTTPException, status

class SimpleRateLimiter:
    """
    Lightweight in-memory IP rate limiter using a sliding window algorithm.
    No external storage (Redis) required.
    """
    def __init__(self, requests_per_minute: int = 30):
        self.requests_per_minute = requests_per_minute
        self.window_seconds = 60
        self.ip_history = defaultdict(deque)

    def check_rate_limit(self, request: Request):
        client_ip = request.client.host if request.client else "127.0.0.1"
        now = time.time()
        history = self.ip_history[client_ip]

        # Evict timestamps older than 60 seconds
        while history and history[0] <= now - self.window_seconds:
            history.popleft()

        if len(history) >= self.requests_per_minute:
            raise HTTPException(
                status_code=status.HTTP_429_TOO_MANY_REQUESTS,
                detail={
                    "error": {
                        "code": "RATE_LIMITED",
                        "message": "Too many requests. Please try again in a minute.",
                    }
                },
            )

        history.append(now)

rate_limiter = SimpleRateLimiter(requests_per_minute=30)
