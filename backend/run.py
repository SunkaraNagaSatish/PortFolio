import os
import uvicorn

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 8000))
    is_production = "PORT" in os.environ
    uvicorn.run("app.main:app", host="0.0.0.0", port=port, reload=not is_production)
