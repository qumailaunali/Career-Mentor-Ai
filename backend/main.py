import os
from pathlib import Path

from dotenv import load_dotenv


load_dotenv(dotenv_path=Path(__file__).parent / ".env")

OPENROUTER_API_KEY = os.getenv("OPENROUTER_API_KEY")

if OPENROUTER_API_KEY:
    print("CareerAI initialized successfully with OpenRouter.")
else:
    raise EnvironmentError("OPENROUTER_API_KEY is missing.")

# Import and export the FastAPI app for Vercel
from api import app

__all__ = ["app"]
