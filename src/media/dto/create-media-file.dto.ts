import { IsString, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateMediaFileDto {
  @ApiProperty({ example: 'image.jpg' })
  @IsString()
  fileName: string;

  @ApiProperty({ example: '/uploads/image.jpg' })
  @IsString()
  url: string;

  @ApiProperty({ example: 'images', required: false })
  @IsOptional()
  @IsString()
  folder?: string;
}

