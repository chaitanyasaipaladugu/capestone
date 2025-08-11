@echo off
echo Starting AI Phishing Detection Platform...

echo.
echo 1. Starting ML Service (Port 5000)...
start "ML Service" cmd /k "cd ml-model && .\venv\Scripts\activate && python model.py"

timeout /t 5 /nobreak > nul

echo.
echo 2. Starting Backend API (Port 4000)...
start "Backend API" cmd /k "cd backend && node server.js"

timeout /t 5 /nobreak > nul

echo.
echo 3. Starting Frontend (Port 3000)...
start "Frontend" cmd /k "cd frontend && npm start"

echo.
echo All services starting...
echo.
echo Check these URLs:
echo - Frontend: http://localhost:3000
echo - Backend API: http://localhost:4000
echo - ML Service: http://localhost:5000
echo.
echo Press any key to exit...
pause > nul