# CryptoPulse Development Stop Script
# This script stops both backend and frontend servers

Write-Host "[*] Stopping CryptoPulse Development Environment..." -ForegroundColor Red
Write-Host ""

# Stop processes on port 5000 (Backend)
$port5000 = Get-NetTCPConnection -LocalPort 5000 -ErrorAction SilentlyContinue | Select-Object -ExpandProperty OwningProcess -Unique
if ($port5000) {
    $port5000 | ForEach-Object { 
        Stop-Process -Id $_ -Force -ErrorAction SilentlyContinue 
    }
    Write-Host "[OK] Stopped backend server (port 5000)" -ForegroundColor Green
} else {
    Write-Host "[INFO] No process running on port 5000" -ForegroundColor Gray
}

# Stop processes on port 3000 (Frontend)
$port3000 = Get-NetTCPConnection -LocalPort 3000 -ErrorAction SilentlyContinue | Select-Object -ExpandProperty OwningProcess -Unique
if ($port3000) {
    $port3000 | ForEach-Object { 
        Stop-Process -Id $_ -Force -ErrorAction SilentlyContinue 
    }
    Write-Host "[OK] Stopped frontend server (port 3000)" -ForegroundColor Green
} else {
    Write-Host "[INFO] No process running on port 3000" -ForegroundColor Gray
}

Write-Host ""
Write-Host "[SUCCESS] All servers stopped!" -ForegroundColor Green
