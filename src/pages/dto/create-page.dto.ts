import { IsEnum, IsString, IsOptional, IsBoolean, IsInt, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { PageType } from '@prisma/client';

export class CreatePageDto {
  @ApiProperty({ enum: PageType, example: PageType.HOME })
  @IsEnum(PageType)
  type: PageType;

  @ApiProperty({ example: 'Home Page' })
  @IsString()
  title: string;

  @ApiProperty({ example: 'Welcome to our website...' })
  @IsString()
  content: string;

  @ApiProperty({ example: 0, required: false })
  @IsOptional()
  @IsInt()
  @Min(0)
  sortOrder?: number;

  @ApiProperty({ example: true, required: false })
  @IsOptional()
  @IsBoolean()
  published?: boolean;
}

