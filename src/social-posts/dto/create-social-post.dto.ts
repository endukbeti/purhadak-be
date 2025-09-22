import { IsString, IsOptional, IsEnum, IsDateString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { SocialPlatform } from '@prisma/client';

export class CreateSocialPostDto {
  @ApiProperty({ enum: SocialPlatform, example: SocialPlatform.FACEBOOK })
  @IsEnum(SocialPlatform)
  platform: SocialPlatform;

  @ApiProperty({ example: 'Check out our latest blog post!' })
  @IsString()
  caption: string;

  @ApiProperty({ example: 'https://example.com/image.jpg', required: false })
  @IsOptional()
  @IsString()
  mediaUrl?: string;

  @ApiProperty({ example: '2024-01-01T10:00:00Z', required: false })
  @IsOptional()
  @IsDateString()
  scheduleAt?: string;

  @ApiProperty({ example: 'DRAFT', required: false })
  @IsOptional()
  @IsString()
  status?: string;
}
