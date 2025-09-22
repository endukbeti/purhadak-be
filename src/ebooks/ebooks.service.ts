import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateEbookDto } from './dto/create-ebook.dto';
import { UpdateEbookDto } from './dto/update-ebook.dto';

@Injectable()
export class EbooksService {
  constructor(private prisma: PrismaService) {}

  async create(createEbookDto: CreateEbookDto) {
    return this.prisma.ebook.create({
      data: createEbookDto,
    });
  }

  async findAll() {
    return this.prisma.ebook.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findOne(id: string) {
    const ebook = await this.prisma.ebook.findUnique({
      where: { id },
    });

    if (!ebook) {
      throw new NotFoundException('Ebook not found');
    }

    return ebook;
  }

  async update(id: string, updateEbookDto: UpdateEbookDto) {
    await this.findOne(id);

    return this.prisma.ebook.update({
      where: { id },
      data: updateEbookDto,
    });
  }

  async remove(id: string) {
    await this.findOne(id);

    return this.prisma.ebook.delete({
      where: { id },
    });
  }
}

