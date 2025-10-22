# CryptoPulse Server Status Check Script

Write-Host ""
Write-Host "=== CRYPTOPULSE SERVER STATUS ===" -ForegroundColor Cyan
Write-Host ""

# Check Backend
Write-Host "Checking backend (port 5000)..." -ForegroundColor Yellow
try {
    $health = Invoke-RestMethod -Uri "http://localhost:5000/api/health" -TimeoutSec 3 -ErrorAction Stop
    Write-Host "[OK] Backend is RUNNING" -ForegroundColor Green
    Write-Host "     Response: $($health.message)" -ForegroundColor Gray
    Write-Host "     URL: http://localhost:5000/api" -ForegroundColor Gray
}
catch {
    Write-Host "[ERROR] Backend is NOT running" -ForegroundColor Red
    Write-Host "     Run 'npm run dev:full' to start servers" -ForegroundColor Yellow
}

Write-Host ""

# Check Frontend
Write-Host "Checking frontend (port 3000)..." -ForegroundColor Yellow
$frontend = Get-NetTCPConnection -LocalPort 3000 -State Listen -ErrorAction SilentlyContinue
if ($frontend) {
    Write-Host "[OK] Frontend is RUNNING" -ForegroundColor Green
    Write-Host "     URL: http://localhost:3000" -ForegroundColor Gray
}
else {
    Write-Host "[ERROR] Frontend is NOT running" -ForegroundColor Red
    Write-Host "     Run 'npm run dev:full' to start servers" -ForegroundColor Yellow
}

Write-Host ""

# Summary
$backendRunning = $null -ne $health
$frontendRunning = $null -ne $frontend

if ($backendRunning -and $frontendRunning) {
    Write-Host "=== STATUS: ALL SYSTEMS GO ===" -ForegroundColor Green
    Write-Host ""
    Write-Host "Your app is ready!" -ForegroundColor Green
    Write-Host "Open http://localhost:3000 in your browser" -ForegroundColor Cyan
}
elseif ($backendRunning -or $frontendRunning) {
    Write-Host "=== STATUS: PARTIAL ===" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Some servers are not running." -ForegroundColor Yellow
    Write-Host "Run: npm run dev:full" -ForegroundColor Cyan
}
else {
    Write-Host "=== STATUS: SERVERS NOT RUNNING ===" -ForegroundColor Red
    Write-Host ""
    Write-Host "No servers are running." -ForegroundColor Red
    Write-Host "Run: npm run dev:full" -ForegroundColor Cyan
}

Write-Host ""
