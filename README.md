# Purhadak Backend API

Backend API untuk sistem manajemen Purhadak menggunakan NestJS, Prisma, dan MySQL.

## 🚀 Fitur

- **Authentication**: JWT + OTP dengan email verification
- **RBAC**: Role-based access control (SUPERUSER, EDITOR, MARKETING, VIEWER)
- **CRUD Operations**: Users, Pages, Blog, Ebooks, Donations, Leads, YouTube Queue, Social Posts, Media, Settings
- **File Upload**: Upload media dengan Multer
- **Rate Limiting**: Proteksi terhadap brute force
- **CORS**: Konfigurasi untuk multiple origins
- **Swagger**: API documentation otomatis

## 📋 Requirements

- Node.js 18+
- MySQL 8+
- npm/pnpm

## 🛠️ Installation

1. Clone repository:
```bash
git clone https://github.com/endukbeti/purhadak-be.git
cd purhadak-be
```

2. Install dependencies:
```bash
npm install
# atau
pnpm install
```

3. Setup environment variables:
```bash
cp .env.example .env
# Edit .env dengan konfigurasi database dan SMTP Anda
```

4. Setup database:
```bash
# Generate Prisma client
npm run prisma:generate

# Run migrations
npm run prisma:migrate

# Seed database dengan superuser
npm run prisma:seed
```

5. Start development server:
```bash
npm run start:dev
```

## 🔧 Environment Variables

```env
# Database Configuration
DATABASE_URL="mysql://root:password@localhost:3306/purhadak_be"

# JWT Configuration
JWT_ACCESS_SECRET="your-access-secret-key"
JWT_REFRESH_SECRET="your-refresh-secret-key"

# SMTP Configuration
SMTP_HOST="smtp.gmail.com"
SMTP_PORT="587"
SMTP_USER="your-email@gmail.com"
SMTP_PASS="your-app-password"
SMTP_FROM="noreply@purhadak.com"

# CORS Configuration
CORS_ORIGINS="http://localhost:3000;http://localhost:3001"

# Rate Limiting
RATE_LIMIT_TTL="3600"
RATE_LIMIT_LIMIT="100"

# Upload Configuration
UPLOAD_PATH="./uploads"

# Application Configuration
PORT="4000"
NODE_ENV="development"
```

## 📚 API Endpoints

### Authentication
- `POST /api/auth/login` - Login dengan email/password
- `POST /api/auth/verify-otp` - Verifikasi OTP
- `GET /api/users/me` - Get current user
- `POST /api/auth/logout` - Logout

### Users (SUPERUSER only)
- `GET /api/users` - List users
- `POST /api/users` - Create user
- `PATCH /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Pages
- `GET /api/pages` - List pages (with type filter)
- `POST /api/pages` - Create page
- `PATCH /api/pages/:id` - Update page
- `DELETE /api/pages/:id` - Delete page

### Blog
- `GET /api/blog` - List blog posts
- `GET /api/blog/:slug` - Get blog post by slug
- `POST /api/blog` - Create blog post
- `PATCH /api/blog/:id` - Update blog post
- `DELETE /api/blog/:id` - Delete blog post

### Other Endpoints
- **Ebooks**: `/api/ebooks`
- **Donations**: `/api/donations`
- **Leads**: `/api/leads`
- **YouTube Queue**: `/api/youtube`
- **Social Posts**: `/api/social-posts`
- **Media**: `/api/media`
- **Settings**: `/api/settings`
- **Health**: `/api/health`

## 🔐 Default Login

- **Email**: `super@purhadak.com`
- **Password**: `Purhadak#2025`
- **Role**: `SUPERUSER`

## 📖 API Documentation

Setelah server berjalan, buka:
- **Swagger UI**: http://localhost:4000/api/docs
- **Health Check**: http://localhost:4000/api/health

## 🗄️ Database Management

Gunakan Prisma Studio untuk mengelola database:
```bash
npx prisma studio
```
Akses: http://localhost:5555

## 🚀 Scripts

```bash
# Development
npm run start:dev

# Build
npm run build

# Production
npm run start:prod

# Prisma
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed

# Database Studio
npx prisma studio
```

## 🏗️ Project Structure

```
src/
├── auth/           # Authentication module
├── blog/           # Blog posts module
├── donations/      # Donations module
├── ebooks/         # Ebooks module
├── leads/          # Leads module
├── media/          # Media upload module
├── pages/          # Pages module
├── prisma/         # Database service
├── settings/       # Settings module
├── social-posts/   # Social posts module
├── users/          # Users module
├── youtube/        # YouTube queue module
├── app.module.ts   # Main app module
└── main.ts         # Application entry point
```

## 🔒 Security Features

- JWT authentication dengan httpOnly cookies
- OTP verification via email
- Rate limiting untuk login/OTP
- CORS protection
- Input validation dengan class-validator
- Password hashing dengan bcrypt

## 📝 License

MIT License

## 🤝 Contributing

1. Fork repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Create Pull Request

## 📞 Support

Untuk pertanyaan atau dukungan, silakan buat issue di repository ini.