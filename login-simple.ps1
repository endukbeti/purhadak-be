# Simple Login Dashboard Purhadak-BE
Write-Host "🚀 Purhadak-BE Simple Login" -ForegroundColor Cyan

# Login
Write-Host "`n📧 Login..." -ForegroundColor Yellow
$loginResponse = Invoke-RestMethod -Uri "http://localhost:4000/api/auth/login" -Method POST -ContentType "application/json" -Body '{"email":"super@purhadak.com","password":"Purhadak#2025"}'
Write-Host "✅ Login berhasil!" -ForegroundColor Green

# Get OTP from database
Write-Host "`n🔍 Mengambil OTP..." -ForegroundColor Yellow
$otpResponse = Invoke-RestMethod -Uri "http://localhost:4000/api/auth/debug-otp" -Method GET
$otp = $otpResponse.otpCode
Write-Host "✅ OTP: $otp" -ForegroundColor Green

# Verify OTP
Write-Host "`n🔑 Verifikasi OTP..." -ForegroundColor Yellow
$body = @{
    email = "super@purhadak.com"
    otp = $otp
} | ConvertTo-Json

$verifyResponse = Invoke-RestMethod -Uri "http://localhost:4000/api/auth/verify-otp" -Method POST -ContentType "application/json" -Body $body
$token = $verifyResponse.access_token
Write-Host "✅ Token berhasil!" -ForegroundColor Green

# Save token
$token | Out-File -FilePath "token.txt" -Encoding UTF8

# Open dashboard
Start-Process "http://localhost:4000/api/docs"
Start-Process "http://localhost:5555"

Write-Host "`n🎯 Dashboard terbuka!" -ForegroundColor Green
Write-Host "📚 API Docs: http://localhost:4000/api/docs" -ForegroundColor Cyan
Write-Host "🗄️ Database: http://localhost:5555" -ForegroundColor Cyan

Write-Host "`n🔐 Token untuk Authorize:" -ForegroundColor Yellow
Write-Host "Bearer $token" -ForegroundColor White

Write-Host "`n✨ Selesai! Dashboard Purhadak-BE siap digunakan!" -ForegroundColor Green

