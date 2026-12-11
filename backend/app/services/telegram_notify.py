import os
import logging
from typing import Dict, Any

import httpx

logger = logging.getLogger(__name__)

TELEGRAM_API_BASE = "https://api.telegram.org"


class TelegramNotifier:
    """
    Pushes visitor contact messages straight to Satish's Telegram, instead of
    storing them server-side (Render's free tier filesystem is ephemeral, so
    persisted storage isn't reliable there anyway).
    """

    def __init__(self):
        self.bot_token = os.getenv("TELEGRAM_BOT_TOKEN")
        self.chat_id = os.getenv("TELEGRAM_CHAT_ID")

    @property
    def is_configured(self) -> bool:
        return bool(self.bot_token and self.chat_id)

    def send_message(self, name: str, contact_info: str, message: str) -> Dict[str, Any]:
        if not self.is_configured:
            logger.warning("Telegram not configured; dropping contact message.")
            return {"delivered": False, "reason": "Contact channel is not configured yet."}

        text = (
            "📨 New portfolio contact message\n\n"
            f"From: {name or 'Anonymous'}\n"
            f"Contact: {contact_info or 'Not provided'}\n\n"
            f"{message}"
        )

        url = f"{TELEGRAM_API_BASE}/bot{self.bot_token}/sendMessage"
        try:
            response = httpx.post(
                url,
                json={"chat_id": self.chat_id, "text": text},
                timeout=10.0,
            )
            response.raise_for_status()
            return {"delivered": True}
        except Exception as e:
            logger.error(f"Failed to deliver Telegram contact message: {e}")
            return {"delivered": False, "reason": "Failed to deliver the message. Please try again later."}


telegram_notifier = TelegramNotifier()
