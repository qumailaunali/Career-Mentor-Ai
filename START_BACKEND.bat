@echo off
REM CareerAI Backend Startup Script for Windows

echo.
echo ====================================================
echo           CareerAI Backend Startup
echo ====================================================
echo.

cd backend

echo [1/3] Checking for .env file...
if not exist .env (
    echo ERROR: .env file not found!
    echo.
    echo Please create backend/.env with:
    echo   OPENAI_API_KEY=your_api_key_here
    echo.
    echo Get your API key from: https://platform.openai.com/api-keys
    pause
    exit /b 1
)

echo [2/3] Installing dependencies...
pip install -r requirements.txt

echo.
echo [3/3] Starting backend server...
echo.
echo Backend will be available at: http://localhost:8000
echo API Documentation at: http://localhost:8000/docs
echo.
echo Press Ctrl+C to stop the server.
echo.

uvicorn api:app --reload --host 127.0.0.1 --port 8000

pause
