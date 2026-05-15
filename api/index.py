"""
Vercel Serverless Function Handler for CareerAI Backend
"""
import sys
from pathlib import Path

# Add backend to path
backend_path = Path(__file__).parent / "backend"
sys.path.insert(0, str(backend_path))

from fastapi import FastAPI
from api import app

# Export the FastAPI app for Vercel
handler = app
