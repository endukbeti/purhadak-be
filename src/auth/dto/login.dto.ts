import { IsEmail, IsString, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class LoginDto {
  @ApiProperty({ example: 'super@purhadak.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'Purhadak#2025' })
  @IsString()
  @MinLength(6)
  password: string;
}

