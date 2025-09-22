# Auto Login Dashboard Purhadak-BE
Write-Host "🚀 Purhadak-BE Auto Login Dashboard" -ForegroundColor Cyan
Write-Host "====================================" -ForegroundColor Cyan

# Step 1: Login otomatis
Write-Host "`n📧 Step 1: Login otomatis..." -ForegroundColor Yellow
try {
    $loginResponse = Invoke-RestMethod -Uri "http://localhost:4000/api/auth/login" -Method POST -ContentType "application/json" -Body '{"email":"super@purhadak.com","password":"Purhadak#2025"}'
    Write-Host "✅ Login berhasil! OTP dikirim ke email." -ForegroundColor Green
    
    # Step 2: Tunggu sebentar untuk email
    Write-Host "`n⏳ Step 2: Menunggu email OTP..." -ForegroundColor Yellow
    Start-Sleep -Seconds 3
    
    # Step 3: Cek OTP dari database langsung
    Write-Host "`n🔍 Step 3: Mengambil OTP dari database..." -ForegroundColor Yellow
    $otpResponse = Invoke-RestMethod -Uri "http://localhost:4000/api/auth/debug-otp" -Method GET -ErrorAction SilentlyContinue
    
    if ($otpResponse -and $otpResponse.otpCode) {
        $otp = $otpResponse.otpCode
        Write-Host "✅ OTP ditemukan: $otp" -ForegroundColor Green
        
        # Step 4: Verify OTP otomatis
        Write-Host "`n🔑 Step 4: Verifikasi OTP otomatis..." -ForegroundColor Yellow
        $body = @{
            email = "super@purhadak.com"
            otp = $otp
        } | ConvertTo-Json
        
        $verifyResponse = Invoke-RestMethod -Uri "http://localhost:4000/api/auth/verify-otp" -Method POST -ContentType "application/json" -Body $body
        
        Write-Host "✅ Login berhasil!" -ForegroundColor Green
        Write-Host "🎉 Token: $($verifyResponse.access_token.Substring(0,50))..." -ForegroundColor Cyan
        Write-Host "👤 User: $($verifyResponse.user.email) - $($verifyResponse.user.role)" -ForegroundColor Yellow
        
        # Simpan token
        $verifyResponse.access_token | Out-File -FilePath "token.txt" -Encoding UTF8
        Write-Host "`n💾 Token disimpan ke token.txt" -ForegroundColor Green
        
        # Buka dashboard
        Write-Host "`n🌐 Membuka dashboard..." -ForegroundColor Green
        Start-Process "http://localhost:4000/api/docs"
        Start-Process "http://localhost:5555"
        
        Write-Host "`n🎯 Dashboard terbuka!" -ForegroundColor Green
        Write-Host "📚 API Docs: http://localhost:4000/api/docs" -ForegroundColor Cyan
        Write-Host "🗄️ Database: http://localhost:5555" -ForegroundColor Cyan
        
        Write-Host "`n🔐 Untuk menggunakan API:" -ForegroundColor Yellow
        Write-Host "1. Klik tombol 'Authorize' di Swagger UI" -ForegroundColor White
        Write-Host "2. Masukkan: Bearer $($verifyResponse.access_token)" -ForegroundColor White
        Write-Host "3. Klik 'Authorize'" -ForegroundColor White
        
    } else {
        Write-Host "❌ OTP tidak ditemukan di database" -ForegroundColor Red
        Write-Host "💡 Coba jalankan script lagi atau login manual" -ForegroundColor Yellow
    }
    
} catch {
    Write-Host "❌ Error: $($_.Exception.Message)" -ForegroundColor Red
    Write-Host "💡 Pastikan server berjalan di http://localhost:4000" -ForegroundColor Yellow
}

Write-Host "`n✨ Purhadak-BE Dashboard siap digunakan!" -ForegroundColor Green

