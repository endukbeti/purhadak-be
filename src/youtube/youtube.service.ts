import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateYouTubeQueueDto } from './dto/create-youtube-queue.dto';
import { UpdateYouTubeQueueDto } from './dto/update-youtube-queue.dto';

@Injectable()
export class YoutubeService {
  constructor(private prisma: PrismaService) {}

  async create(createYouTubeQueueDto: CreateYouTubeQueueDto) {
    return this.prisma.youTubeQueue.create({
      data: createYouTubeQueueDto,
    });
  }

  async findAll() {
    return this.prisma.youTubeQueue.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findOne(id: string) {
    const youtubeQueue = await this.prisma.youTubeQueue.findUnique({
      where: { id },
    });

    if (!youtubeQueue) {
      throw new NotFoundException('YouTube queue item not found');
    }

    return youtubeQueue;
  }

  async update(id: string, updateYouTubeQueueDto: UpdateYouTubeQueueDto) {
    await this.findOne(id);

    return this.prisma.youTubeQueue.update({
      where: { id },
      data: updateYouTubeQueueDto,
    });
  }

  async remove(id: string) {
    await this.findOne(id);

    return this.prisma.youTubeQueue.delete({
      where: { id },
    });
  }
}
