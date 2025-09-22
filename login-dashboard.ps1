# Script Login Dashboard Purhadak-BE
Write-Host "🔐 Purhadak-BE Dashboard Login" -ForegroundColor Cyan
Write-Host "================================" -ForegroundColor Cyan

# Step 1: Login
Write-Host "`n📧 Step 1: Login..." -ForegroundColor Yellow
$loginResponse = Invoke-RestMethod -Uri "http://localhost:4000/api/auth/login" -Method POST -ContentType "application/json" -Body '{"email":"super@purhadak.com","password":"Purhadak#2025"}'
Write-Host "✅ Login berhasil! OTP dikirim ke email." -ForegroundColor Green

# Step 2: Get OTP from user
Write-Host "`n📱 Step 2: Masukkan OTP dari email..." -ForegroundColor Yellow
$otp = Read-Host "Masukkan kode OTP (6 digit)"

# Step 3: Verify OTP
Write-Host "`n🔑 Step 3: Verifikasi OTP..." -ForegroundColor Yellow
try {
    $body = @{
        email = "super@purhadak.com"
        otp = $otp
    } | ConvertTo-Json
    
    $verifyResponse = Invoke-RestMethod -Uri "http://localhost:4000/api/auth/verify-otp" -Method POST -ContentType "application/json" -Body $body
    
    Write-Host "✅ Login berhasil!" -ForegroundColor Green
    Write-Host "🎉 Token: $($verifyResponse.access_token.Substring(0,50))..." -ForegroundColor Cyan
    Write-Host "👤 User: $($verifyResponse.user.email) - $($verifyResponse.user.role)" -ForegroundColor Yellow
    
    # Save token to file
    $verifyResponse.access_token | Out-File -FilePath "token.txt" -Encoding UTF8
    Write-Host "`n💾 Token disimpan ke token.txt" -ForegroundColor Green
    
    # Open dashboard
    Write-Host "`n🌐 Membuka dashboard..." -ForegroundColor Green
    Start-Process "http://localhost:4000/api/docs"
    
    Write-Host "`n🎯 Dashboard terbuka di browser!" -ForegroundColor Green
    Write-Host "📚 URL: http://localhost:4000/api/docs" -ForegroundColor Cyan
    Write-Host "🗄️ Database: http://localhost:5555" -ForegroundColor Cyan
    
} catch {
    Write-Host "❌ Error: $($_.Exception.Message)" -ForegroundColor Red
    Write-Host "💡 Coba masukkan OTP yang benar atau login ulang." -ForegroundColor Yellow
}

Write-Host "`n✨ Selesai! Dashboard Purhadak-BE siap digunakan." -ForegroundColor Green
