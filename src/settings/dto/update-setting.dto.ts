import { IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateSettingDto {
  @ApiProperty({ example: 'site_title' })
  @IsString()
  keyName: string;

  @ApiProperty({ example: 'Purhadak - Your Trusted Partner' })
  @IsString()
  value: string;
}

