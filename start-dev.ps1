# CryptoPulse Development Startup Script
# This script starts both backend and frontend servers

Write-Host "[*] Starting CryptoPulse Development Environment..." -ForegroundColor Cyan
Write-Host ""

# Check if node is installed
if (!(Get-Command node -ErrorAction SilentlyContinue)) {
    Write-Host "[ERROR] Node.js is not installed or not in PATH" -ForegroundColor Red
    exit 1
}

# Kill any existing processes on ports 3000 and 5000
Write-Host "[*] Cleaning up existing processes..." -ForegroundColor Yellow

$port5000 = Get-NetTCPConnection -LocalPort 5000 -ErrorAction SilentlyContinue | Select-Object -ExpandProperty OwningProcess -Unique
if ($port5000) {
    $port5000 | ForEach-Object { Stop-Process -Id $_ -Force -ErrorAction SilentlyContinue }
    Write-Host "   [OK] Stopped process on port 5000" -ForegroundColor Green
}

$port3000 = Get-NetTCPConnection -LocalPort 3000 -ErrorAction SilentlyContinue | Select-Object -ExpandProperty OwningProcess -Unique
if ($port3000) {
    $port3000 | ForEach-Object { Stop-Process -Id $_ -Force -ErrorAction SilentlyContinue }
    Write-Host "   [OK] Stopped process on port 3000" -ForegroundColor Green
}

Start-Sleep -Seconds 1

Write-Host ""
Write-Host "[*] Starting Backend Server (Port 5000)..." -ForegroundColor Cyan

# Start backend server in a new window
$backendPath = Join-Path $PSScriptRoot "server"
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$backendPath'; Write-Host '[BACKEND] Starting server...' -ForegroundColor Green; npm start"

# Wait for backend to start
Write-Host "   [*] Waiting for backend to initialize..." -ForegroundColor Yellow
Start-Sleep -Seconds 3

# Check if backend is running
try {
    $response = Invoke-WebRequest -Uri "http://localhost:5000/api/health" -UseBasicParsing -TimeoutSec 5 -ErrorAction Stop
    Write-Host "   [OK] Backend server is running!" -ForegroundColor Green
}
catch {
    Write-Host "   [WARN] Backend server might still be starting..." -ForegroundColor Yellow
}

Write-Host ""
Write-Host "[*] Starting Frontend Server (Port 3000)..." -ForegroundColor Cyan

# Start frontend server in a new window
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot'; Write-Host '[FRONTEND] Starting server...' -ForegroundColor Blue; npm run dev"

Write-Host ""
Write-Host "[SUCCESS] Development environment is starting!" -ForegroundColor Green
Write-Host ""
Write-Host "[INFO] Important Notes:" -ForegroundColor Cyan
Write-Host "   - Backend API: http://localhost:5000" -ForegroundColor White
Write-Host "   - Frontend App: http://localhost:3000" -ForegroundColor White
Write-Host "   - Running in DEMO MODE (in-memory storage)" -ForegroundColor Yellow
Write-Host "   - Close the terminal windows to stop the servers" -ForegroundColor White
Write-Host ""
Write-Host "[*] Happy coding!" -ForegroundColor Magenta
