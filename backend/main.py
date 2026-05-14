import os
from pathlib import Path

from dotenv import load_dotenv


load_dotenv(dotenv_path=Path(__file__).parent / ".env")

OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")

if OPENAI_API_KEY:
    print("CareerAI initialized successfully with OpenAI.")
else:
    raise EnvironmentError("OPENAI_API_KEY is missing.")
