import time
from collections import defaultdict, deque
from fastapi import Request, HTTPException, status


class SimpleRateLimiter:
    """
    Lightweight in-memory rate limiter protecting a shared, free-tier LLM
    API key from abuse. Three layers, all in-memory (no Redis/DB needed):
      - per-IP sliding window (burst protection)
      - per-IP daily cap (stop one visitor from draining the whole budget)
      - global daily cap (hard ceiling across all visitors)
    State resets on process restart, which is fine for a single Render
    instance on the free tier.
    """

    def __init__(
        self,
        requests_per_minute: int = 6,
        requests_per_day_per_ip: int = 30,
        requests_per_day_global: int = 200,
    ):
        self.requests_per_minute = requests_per_minute
        self.window_seconds = 60
        self.requests_per_day_per_ip = requests_per_day_per_ip
        self.requests_per_day_global = requests_per_day_global
        self.day_seconds = 24 * 60 * 60

        self.ip_minute_history = defaultdict(deque)
        self.ip_day_history = defaultdict(deque)
        self.global_day_history = deque()

    @staticmethod
    def _client_ip(request: Request) -> str:
        # Render (and most PaaS hosts) sit behind a reverse proxy, so the
        # real visitor IP arrives via X-Forwarded-For, not request.client.
        forwarded = request.headers.get("x-forwarded-for")
        if forwarded:
            return forwarded.split(",")[0].strip()
        return request.client.host if request.client else "unknown"

    @staticmethod
    def _evict_older_than(history: deque, cutoff: float):
        while history and history[0] <= cutoff:
            history.popleft()

    def check_rate_limit(self, request: Request):
        client_ip = self._client_ip(request)
        now = time.time()

        minute_history = self.ip_minute_history[client_ip]
        self._evict_older_than(minute_history, now - self.window_seconds)

        day_history = self.ip_day_history[client_ip]
        self._evict_older_than(day_history, now - self.day_seconds)

        self._evict_older_than(self.global_day_history, now - self.day_seconds)

        if len(self.global_day_history) >= self.requests_per_day_global:
            self._reject("Daily request limit reached for this service. Please try again tomorrow.")

        if len(day_history) >= self.requests_per_day_per_ip:
            self._reject("You've reached today's request limit. Please try again tomorrow.")

        if len(minute_history) >= self.requests_per_minute:
            self._reject("Too many requests. Please try again in a minute.")

        minute_history.append(now)
        day_history.append(now)
        self.global_day_history.append(now)

    @staticmethod
    def _reject(message: str):
        raise HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail={
                "error": {
                    "code": "RATE_LIMITED",
                    "message": message,
                }
            },
        )


rate_limiter = SimpleRateLimiter(
    requests_per_minute=6,
    requests_per_day_per_ip=30,
    requests_per_day_global=200,
)
