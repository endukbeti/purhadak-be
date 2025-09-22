import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UpdateSettingDto } from './dto/update-setting.dto';

@Injectable()
export class SettingsService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.setting.findMany({
      orderBy: {
        keyName: 'asc',
      },
    });
  }

  async findOne(keyName: string) {
    const setting = await this.prisma.setting.findUnique({
      where: { keyName },
    });

    if (!setting) {
      throw new NotFoundException('Setting not found');
    }

    return setting;
  }

  async update(keyName: string, updateSettingDto: UpdateSettingDto) {
    const setting = await this.prisma.setting.findUnique({
      where: { keyName },
    });

    if (!setting) {
      // Create new setting if it doesn't exist
      return this.prisma.setting.create({
        data: {
          keyName,
          value: updateSettingDto.value,
        },
      });
    }

    return this.prisma.setting.update({
      where: { keyName },
      data: updateSettingDto,
    });
  }

  async upsert(keyName: string, value: string) {
    return this.prisma.setting.upsert({
      where: { keyName },
      update: { value },
      create: { keyName, value },
    });
  }
}

