@echo off
echo [*] Starting CryptoPulse Development Environment...
echo.

REM Start backend server in a new window
echo [*] Starting Backend Server (Port 5000)...
start "CryptoPulse Backend" cmd /k "cd server && npm start"

REM Wait a moment for backend to start
timeout /t 3 /nobreak >nul

echo [*] Starting Frontend Server (Port 3000)...
start "CryptoPulse Frontend" cmd /k "npm run dev"

echo.
echo [SUCCESS] Development environment is starting!
echo.
echo [INFO] Important Notes:
echo    - Backend API: http://localhost:5000
echo    - Frontend App: http://localhost:3000
echo    - Running in DEMO MODE (in-memory storage)
echo    - Close the command windows to stop the servers
echo.
echo [*] Happy coding!
echo.
pause
