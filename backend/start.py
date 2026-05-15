#!/usr/bin/env python3
"""
Backend startup entrypoint for Vercel
"""
import sys
from pathlib import Path

# Ensure backend directory is in path
backend_dir = Path(__file__).parent
if str(backend_dir) not in sys.path:
    sys.path.insert(0, str(backend_dir))

# Import and run the FastAPI app
from api import app

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        app,
        host="0.0.0.0",
        port=3000,
        log_level="info"
    )
