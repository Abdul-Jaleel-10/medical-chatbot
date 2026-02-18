@echo off
REM Medical Chatbot - Quick Start Script for Windows

echo.
echo ====================================
echo  MedAI ChatBot - Quick Start
echo ====================================
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Node.js is not installed!
    echo Please download from https://nodejs.org/
    pause
    exit /b 1
)

echo [OK] Node.js is installed
echo.

REM Check if backend is set up
if not exist "backend\node_modules" (
    echo [SETUP] Installing backend dependencies...
    cd backend
    call npm install
    if errorlevel 1 (
        echo [ERROR] Failed to install backend dependencies
        pause
        exit /b 1
    )
    cd ..
)

echo [OK] Backend ready
echo.

REM Check if frontend is set up
if not exist "frontend\node_modules" (
    echo [SETUP] Installing frontend dependencies...
    cd frontend
    call npm install
    if errorlevel 1 (
        echo [ERROR] Failed to install frontend dependencies
        pause
        exit /b 1
    )
    cd ..
)

echo [OK] Frontend ready
echo.

REM Check .env file
if not exist "backend\.env" (
    echo [ACTION REQUIRED] Backend .env file not found!
    echo.
    echo Please create backend\.env with:
    echo   GROQ_API_KEY=your_api_key_here
    echo   PORT=5000
    echo   NODE_ENV=development
    echo.
    echo Get your API key from: https://console.groq.com
    echo.
    pause
    exit /b 1
)

echo ====================================
echo  Starting Medical Chatbot
echo ====================================
echo.
echo Opening 2 terminals...
echo.
echo - Terminal 1: Backend on http://localhost:5000
echo - Terminal 2: Frontend on http://localhost:3000
echo.
echo When ready, open your browser to:
echo   http://localhost:3000
echo.
echo Press Ctrl+C in either terminal to stop
echo.

REM Start backend
start cmd /k "cd backend && npm start"

REM Wait a moment for backend to start
timeout /t 2 /nobreak

REM Start frontend
start cmd /k "cd frontend && npm run dev"

echo.
echo [OK] Both servers starting...
echo Frontend will open automatically in 3 seconds
timeout /t 3 /nobreak

start http://localhost:3000

echo.
echo Setup complete! Enjoy MedAI ChatBot!
echo.
pause
