import { IsString, IsOptional, IsEnum, IsNumber, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
// No enum needed for donation status - using string

export class CreateDonationDto {
  @ApiProperty({ example: 'Education Fund' })
  @IsString()
  campaign: string;

  @ApiProperty({ example: 100.00 })
  @IsNumber()
  @Min(0)
  amount: number;

  @ApiProperty({ example: 'John Doe', required: false })
  @IsOptional()
  @IsString()
  donorName?: string;

  @ApiProperty({ example: 'PENDING', required: false })
  @IsOptional()
  @IsString()
  status?: string;
}
