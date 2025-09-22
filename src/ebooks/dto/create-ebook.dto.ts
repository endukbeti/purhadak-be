import { IsString, IsOptional, IsBoolean, IsNumber, IsArray, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateEbookDto {
  @ApiProperty({ example: 'Advanced React Patterns' })
  @IsString()
  title: string;

  @ApiProperty({ example: 'Learn advanced React patterns...', required: false })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ example: 'https://example.com/ebook.pdf' })
  @IsString()
  fileUrl: string;

  @ApiProperty({ example: 'Technology', required: false })
  @IsOptional()
  @IsString()
  category?: string;

  @ApiProperty({ example: 'react,javascript,frontend', required: false })
  @IsOptional()
  @IsString()
  tags?: string;

  @ApiProperty({ example: true, required: false })
  @IsOptional()
  @IsBoolean()
  isFree?: boolean;

  @ApiProperty({ example: 29.99, required: false })
  @IsOptional()
  @IsNumber()
  @Min(0)
  price?: number;

  @ApiProperty({ example: true, required: false })
  @IsOptional()
  @IsBoolean()
  published?: boolean;
}
