import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBlogPostDto } from './dto/create-blog-post.dto';
import { UpdateBlogPostDto } from './dto/update-blog-post.dto';
import { PublishStatus } from '@prisma/client';

@Injectable()
export class BlogService {
  constructor(private prisma: PrismaService) {}

  async create(createBlogPostDto: CreateBlogPostDto) {
    const slug = this.generateSlug(createBlogPostDto.title);
    
    return this.prisma.blogPost.create({
      data: {
        ...createBlogPostDto,
        slug,
      },
    });
  }

  async findAll() {
    return this.prisma.blogPost.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findBySlug(slug: string) {
    const blogPost = await this.prisma.blogPost.findUnique({
      where: { slug },
    });

    if (!blogPost) {
      throw new NotFoundException('Blog post not found');
    }

    return blogPost;
  }

  async findOne(id: string) {
    const blogPost = await this.prisma.blogPost.findUnique({
      where: { id },
    });

    if (!blogPost) {
      throw new NotFoundException('Blog post not found');
    }

    return blogPost;
  }

  async update(id: string, updateBlogPostDto: UpdateBlogPostDto) {
    await this.findOne(id);

    const updateData: any = { ...updateBlogPostDto };
    
    // Generate new slug if title is being updated
    if (updateBlogPostDto.title) {
      updateData.slug = this.generateSlug(updateBlogPostDto.title);
    }

    return this.prisma.blogPost.update({
      where: { id },
      data: updateData,
    });
  }

  async remove(id: string) {
    await this.findOne(id);

    return this.prisma.blogPost.delete({
      where: { id },
    });
  }

  private generateSlug(title: string): string {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9 -]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-+|-+$/g, '');
  }
}
