# VeriCity - Quick Start Script for Windows PowerShell
# Run this after completing initial setup

Write-Host "==================================" -ForegroundColor Cyan
Write-Host "  VeriCity Quick Start" -ForegroundColor Cyan
Write-Host "==================================" -ForegroundColor Cyan
Write-Host ""

Write-Host "Starting VeriCity Backend..." -ForegroundColor Green
Write-Host ""

# Start MongoDB (if installed locally)
Write-Host "Checking MongoDB status..." -ForegroundColor Yellow
$mongoService = Get-Service -Name "MongoDB" -ErrorAction SilentlyContinue
if ($mongoService) {
    if ($mongoService.Status -ne "Running") {
        Write-Host "Starting MongoDB service..." -ForegroundColor Yellow
        Start-Service -Name "MongoDB"
        Start-Sleep -Seconds 2
    }
    Write-Host "✓ MongoDB is running" -ForegroundColor Green
} else {
    Write-Host "⚠ MongoDB service not found. Make sure MongoDB is installed or use MongoDB Atlas." -ForegroundColor Yellow
}

Write-Host ""
Write-Host "Starting Backend Server..." -ForegroundColor Green
Write-Host "Backend will run on http://localhost:3000" -ForegroundColor Cyan
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Yellow
Write-Host "1. Open a new terminal" -ForegroundColor White
Write-Host "2. cd vericity-app" -ForegroundColor White
Write-Host "3. Update API URL in src/constants/config.js with your IP" -ForegroundColor White
Write-Host "4. Run: npm start" -ForegroundColor White
Write-Host ""
Write-Host "Press Ctrl+C to stop the backend server" -ForegroundColor Yellow
Write-Host "==================================" -ForegroundColor Cyan
Write-Host ""

# Navigate to backend and start server
Set-Location -Path "backend"
npm run dev
