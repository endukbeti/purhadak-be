# Dashboard Purhadak-BE - Siap Pakai
Write-Host "🚀 Purhadak-BE Dashboard" -ForegroundColor Cyan
Write-Host "=========================" -ForegroundColor Cyan

# Start server jika belum running
Write-Host "`n🔧 Memastikan server berjalan..." -ForegroundColor Yellow
$serverRunning = $false
try {
    $response = Invoke-RestMethod -Uri "http://localhost:4000/api/health" -Method GET -TimeoutSec 2
    $serverRunning = $true
    Write-Host "✅ Server sudah berjalan!" -ForegroundColor Green
} catch {
    Write-Host "⚠️ Server belum berjalan, memulai server..." -ForegroundColor Yellow
    Start-Process powershell -ArgumentList "-Command", "cd '$PWD'; npm run start:dev" -WindowStyle Minimized
    Start-Sleep -Seconds 5
    Write-Host "✅ Server dimulai!" -ForegroundColor Green
}

# Buka dashboard
Write-Host "`n🌐 Membuka dashboard..." -ForegroundColor Yellow
Start-Process "http://localhost:4000/api/docs"
Start-Process "http://localhost:5555"

Write-Host "`n✅ Dashboard terbuka!" -ForegroundColor Green
Write-Host "📚 API Docs: http://localhost:4000/api/docs" -ForegroundColor Cyan
Write-Host "🗄️ Database: http://localhost:5555" -ForegroundColor Cyan

Write-Host "`n🔐 LOGIN DASHBOARD:" -ForegroundColor Yellow
Write-Host "===================" -ForegroundColor Yellow
Write-Host "1. Email: super@purhadak.com" -ForegroundColor White
Write-Host "2. Password: Purhadak#2025" -ForegroundColor White
Write-Host "3. Role: SUPERUSER" -ForegroundColor White

Write-Host "`n📋 CARA LOGIN:" -ForegroundColor Yellow
Write-Host "===============" -ForegroundColor Yellow
Write-Host "1. Di Swagger UI, scroll ke 'Authentication'" -ForegroundColor White
Write-Host "2. Klik 'POST /api/auth/login'" -ForegroundColor White
Write-Host "3. Klik 'Try it out'" -ForegroundColor White
Write-Host "4. Masukkan email dan password" -ForegroundColor White
Write-Host "5. Klik 'Execute'" -ForegroundColor White
Write-Host "6. Cek email untuk OTP" -ForegroundColor White
Write-Host "7. Klik 'POST /api/auth/verify-otp'" -ForegroundColor White
Write-Host "8. Masukkan OTP dari email" -ForegroundColor White
Write-Host "9. Klik 'Execute'" -ForegroundColor White
Write-Host "10. Klik 'Authorize' dan masukkan token" -ForegroundColor White

Write-Host "`n🎯 SELESAI! Dashboard Purhadak-BE siap digunakan!" -ForegroundColor Green

