import { IsString, IsOptional, IsEnum, IsDateString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { PublishStatus } from '@prisma/client';

export class CreateBlogPostDto {
  @ApiProperty({ example: 'My First Blog Post' })
  @IsString()
  title: string;

  @ApiProperty({ example: 'This is a brief excerpt...', required: false })
  @IsOptional()
  @IsString()
  excerpt?: string;

  @ApiProperty({ example: 'Full blog post content here...' })
  @IsString()
  content: string;

  @ApiProperty({ example: 'https://example.com/cover.jpg', required: false })
  @IsOptional()
  @IsString()
  coverUrl?: string;

  @ApiProperty({ example: { title: 'SEO Title', description: 'SEO Description' }, required: false })
  @IsOptional()
  seoMeta?: any;

  @ApiProperty({ enum: PublishStatus, example: PublishStatus.DRAFT, required: false })
  @IsOptional()
  @IsEnum(PublishStatus)
  status?: PublishStatus;

  @ApiProperty({ example: '2024-01-01T00:00:00Z', required: false })
  @IsOptional()
  @IsDateString()
  publishedAt?: string;
}
