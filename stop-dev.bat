@echo off
echo [*] Stopping CryptoPulse Development Environment...
echo.

REM Kill processes on port 5000
for /f "tokens=5" %%a in ('netstat -aon ^| findstr :5000 ^| findstr LISTENING') do (
    echo [OK] Stopping backend server (port 5000)...
    taskkill /F /PID %%a >nul 2>&1
)

REM Kill processes on port 3000
for /f "tokens=5" %%a in ('netstat -aon ^| findstr :3000 ^| findstr LISTENING') do (
    echo [OK] Stopping frontend server (port 3000)...
    taskkill /F /PID %%a >nul 2>&1
)

echo.
echo [SUCCESS] All servers stopped!
echo.
pause
