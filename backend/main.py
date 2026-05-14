import os

from dotenv import load_dotenv


load_dotenv()

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

if GEMINI_API_KEY:
    print("CareerAI initialized successfully.")
else:
    raise EnvironmentError("GEMINI_API_KEY is missing.")
