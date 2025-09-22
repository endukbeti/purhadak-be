import { IsString, IsOptional, IsEnum, IsDateString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
// No enum needed for YouTube status - using string

export class CreateYouTubeQueueDto {
  @ApiProperty({ example: 'How to Build a React App' })
  @IsString()
  title: string;

  @ApiProperty({ example: 'Learn how to build a React application...', required: false })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ example: '2024-01-01T10:00:00Z', required: false })
  @IsOptional()
  @IsDateString()
  scheduleAt?: string;

  @ApiProperty({ example: 'DRAFT', required: false })
  @IsOptional()
  @IsString()
  status?: string;

  @ApiProperty({ example: 'dQw4w9WgXcQ', required: false })
  @IsOptional()
  @IsString()
  youtubeVideoId?: string;
}
