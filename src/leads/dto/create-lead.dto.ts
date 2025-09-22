import { IsString, IsOptional, IsEmail, IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
// No enum needed for lead status - using boolean handled field

export class CreateLeadDto {
  @ApiProperty({ example: 'John Doe' })
  @IsString()
  name: string;

  @ApiProperty({ example: 'john@example.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: '+1234567890', required: false })
  @IsOptional()
  @IsString()
  phone?: string;

  @ApiProperty({ example: 'Interested in your services...', required: false })
  @IsOptional()
  @IsString()
  message?: string;

  @ApiProperty({ example: false, required: false })
  @IsOptional()
  handled?: boolean;

  @ApiProperty({ example: 'user-uuid', required: false })
  @IsOptional()
  @IsString()
  assigneeId?: string;
}
