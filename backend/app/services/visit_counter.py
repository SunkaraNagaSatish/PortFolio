from datetime import date, datetime, timezone
from threading import Lock


class VisitCounter:
    """In-memory visit counter. Resets on restart/redeploy — this is a
    lightweight engagement display, not durable analytics."""

    def __init__(self):
        self._lock = Lock()
        self._total = 0
        self._day = date.today()
        self._today_count = 0
        self._started_at = datetime.now(timezone.utc)

    def record_visit(self):
        with self._lock:
            today = date.today()
            if today != self._day:
                self._day = today
                self._today_count = 0
            self._total += 1
            self._today_count += 1
            return {
                "total": self._total,
                "today": self._today_count,
                "since": self._started_at.isoformat(),
            }


visit_counter = VisitCounter()
