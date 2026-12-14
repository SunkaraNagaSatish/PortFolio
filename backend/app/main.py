import os
import logging
from fastapi import FastAPI, Request, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("satish-ai-backend")

app = FastAPI(
    title="Satish AI Backend",
    description="Backend API powering Satish AI Mini Gemini agent with portfolio knowledge & read-only Google Calendar availability",
    version="1.0.0",
)

# Configure CORS
frontend_origin = os.getenv("FRONTEND_ORIGIN", "http://localhost:5173")
origins = [
    frontend_origin,
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:5174",
    "http://127.0.0.1:5174",
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    "http://localhost:8000",
    "http://127.0.0.1:8000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_origin_regex=r"https?://(localhost|127\.0\.0\.1)(:\d+)?",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Include API Routers
from app.api import chat_router, availability_router, visits_router
app.include_router(chat_router, prefix="/api", tags=["Chat"])
app.include_router(availability_router, prefix="/api", tags=["Availability"])
app.include_router(visits_router, prefix="/api", tags=["Visits"])


@app.get("/health", tags=["Health"])
def health_check():
    """Health check endpoint for V1 specification."""
    return {"status": "ok", "service": "satish-ai-backend"}


@app.exception_handler(HTTPException)
async def http_exception_handler(request: Request, exc: HTTPException):
    return JSONResponse(
        status_code=exc.status_code,
        content=exc.detail if isinstance(exc.detail, dict) else {"error": {"code": "HTTP_ERROR", "message": str(exc.detail)}},
    )


@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    """Global exception handler ensuring clean, structured JSON errors with zero stack trace leakage."""
    if isinstance(exc, HTTPException):
        return await http_exception_handler(request, exc)
    logger.error(f"Unhandled server error: {type(exc).__name__}: {exc}", exc_info=True)
    return JSONResponse(
        status_code=500,
        content={
            "error": {
                "code": "INTERNAL_ERROR",
                "message": "An internal server error occurred. Please try again later.",
            }
        },
    )


