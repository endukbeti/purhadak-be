# Script Buka Dashboard Purhadak-BE
Write-Host "🚀 Membuka Dashboard Purhadak-BE..." -ForegroundColor Green

# Buka Swagger UI Dashboard
Write-Host "📚 Membuka API Documentation..." -ForegroundColor Yellow
Start-Process "http://localhost:4000/api/docs"

# Buka Database Dashboard
Write-Host "🗄️ Membuka Database Dashboard..." -ForegroundColor Yellow
Start-Process "http://localhost:5555"

Write-Host "`n✅ Dashboard terbuka!" -ForegroundColor Green
Write-Host "📚 API Docs: http://localhost:4000/api/docs" -ForegroundColor Cyan
Write-Host "🗄️ Database: http://localhost:5555" -ForegroundColor Cyan
Write-Host "💚 Health: http://localhost:4000/api/health" -ForegroundColor Cyan

Write-Host "`n🔐 Untuk Login:" -ForegroundColor Yellow
Write-Host "1. Email: super@purhadak.com" -ForegroundColor White
Write-Host "2. Password: Purhadak#2025" -ForegroundColor White
Write-Host "3. Gunakan endpoint POST /api/auth/login di Swagger UI" -ForegroundColor White

Write-Host "`n🎉 Dashboard Purhadak-BE siap digunakan!" -ForegroundColor Green

