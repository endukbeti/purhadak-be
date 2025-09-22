import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcryptjs';
import { PrismaService } from '../prisma/prisma.service';
import { LoginDto } from './dto/login.dto';
import { VerifyOtpDto } from './dto/verify-otp.dto';
import { EmailService } from './email.service';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
    private configService: ConfigService,
    private emailService: EmailService,
  ) {}

  async login(loginDto: LoginDto) {
    const { email, password } = loginDto;

    // Find user by email
    const user = await this.prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // Check password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // Check user status
    if (user.status !== 'ACTIVE') {
      throw new UnauthorizedException('Account is not active');
    }

    // Generate OTP
    const otp = this.generateOtp();
    const expiresAt = new Date(Date.now() + 60 * 60 * 1000); // 60 minutes (1 hour)

    // Save OTP to user record
    await this.prisma.user.update({
      where: { email },
      data: {
        otpCode: otp,
        otpExpiresAt: expiresAt,
      },
    });

    // Send OTP via email
    await this.emailService.sendOtp(email, otp);

    return {
      message: 'OTP sent to your email',
      email,
    };
  }

  async verifyOtp(verifyOtpDto: VerifyOtpDto) {
    const { email, otp } = verifyOtpDto;

    // Find user with valid OTP
    const user = await this.prisma.user.findFirst({
      where: {
        email,
        otpCode: otp,
        otpExpiresAt: {
          gt: new Date(),
        },
      },
    });

    if (!user) {
      throw new BadRequestException('Invalid or expired OTP');
    }

    // Clear OTP from user record
    await this.prisma.user.update({
      where: { id: user.id },
      data: {
        otpCode: null,
        otpExpiresAt: null,
      },
    });

    // User already found above, no need to query again

    // Generate JWT token
    const payload = { sub: user.id, email: user.email, role: user.role };
    const token = this.jwtService.sign(payload);

    return {
      access_token: token,
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
      },
    };
  }

  async getCurrentUser(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        role: true,
        status: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    if (!user) {
      throw new UnauthorizedException('User not found');
    }

    return user;
  }

  async logout(userId: string) {
    // In a real application, you might want to blacklist the token
    // For now, we'll just return a success message
    return { message: 'Logged out successfully' };
  }

  async debugOtp() {
    const user = await this.prisma.user.findUnique({
      where: { email: 'super@purhadak.com' },
      select: {
        email: true,
        otpCode: true,
        otpExpiresAt: true,
        status: true,
      },
    });

    if (!user) {
      return { error: 'User not found' };
    }

    const now = new Date();
    const isExpired = user.otpExpiresAt ? user.otpExpiresAt < now : true;
    const timeLeft = user.otpExpiresAt ? Math.max(0, Math.floor((user.otpExpiresAt.getTime() - now.getTime()) / 1000)) : 0;

    return {
      email: user.email,
      otpCode: user.otpCode,
      otpExpiresAt: user.otpExpiresAt,
      status: user.status,
      isExpired,
      timeLeftSeconds: timeLeft,
      currentTime: now,
    };
  }


  private generateOtp(): string {
    return Math.floor(100000 + Math.random() * 900000).toString();
  }
}
