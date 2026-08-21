import os

RESUME_PATH = os.path.join(os.path.dirname(__file__), "Resume.txt")

def load_resume_text() -> str:
    """Load updated resume text from app/knowledge/Resume.txt if present."""
    if os.path.exists(RESUME_PATH):
        try:
            with open(RESUME_PATH, "r", encoding="utf-8") as f:
                return f.read().strip()
        except Exception as e:
            return f"Error reading Resume.txt: {e}"
    return ""

RESUME_TEXT = load_resume_text()
