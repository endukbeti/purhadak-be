import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateSocialPostDto } from './dto/create-social-post.dto';
import { UpdateSocialPostDto } from './dto/update-social-post.dto';

@Injectable()
export class SocialPostsService {
  constructor(private prisma: PrismaService) {}

  async create(createSocialPostDto: CreateSocialPostDto, userId: string) {
    return this.prisma.socialPost.create({
      data: {
        ...createSocialPostDto,
        createdBy: userId,
      },
    });
  }

  async findAll() {
    return this.prisma.socialPost.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findOne(id: string) {
    const socialPost = await this.prisma.socialPost.findUnique({
      where: { id },
    });

    if (!socialPost) {
      throw new NotFoundException('Social post not found');
    }

    return socialPost;
  }

  async update(id: string, updateSocialPostDto: UpdateSocialPostDto) {
    await this.findOne(id);

    return this.prisma.socialPost.update({
      where: { id },
      data: updateSocialPostDto,
    });
  }

  async remove(id: string) {
    await this.findOne(id);

    return this.prisma.socialPost.delete({
      where: { id },
    });
  }
}
