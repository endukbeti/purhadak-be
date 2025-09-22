import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ThrottlerModule } from '@nestjs/throttler';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { PagesModule } from './pages/pages.module';
import { BlogModule } from './blog/blog.module';
import { EbooksModule } from './ebooks/ebooks.module';
import { DonationsModule } from './donations/donations.module';
import { LeadsModule } from './leads/leads.module';
import { YoutubeModule } from './youtube/youtube.module';
import { SocialPostsModule } from './social-posts/social-posts.module';
import { MediaModule } from './media/media.module';
import { SettingsModule } from './settings/settings.module';
import { HealthModule } from './health/health.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    ThrottlerModule.forRoot([{
      ttl: parseInt(process.env.RATE_LIMIT_TTL || '3600') * 1000,
      limit: parseInt(process.env.RATE_LIMIT_LIMIT || '100'),
    }]),
    PrismaModule,
    AuthModule,
    UsersModule,
    PagesModule,
    BlogModule,
    EbooksModule,
    DonationsModule,
    LeadsModule,
    YoutubeModule,
    SocialPostsModule,
    MediaModule,
    SettingsModule,
    HealthModule,
  ],
})
export class AppModule {}

