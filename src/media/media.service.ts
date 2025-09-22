import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMediaFileDto } from './dto/create-media-file.dto';
import { UpdateMediaFileDto } from './dto/update-media-file.dto';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class MediaService {
  constructor(
    private prisma: PrismaService,
    private configService: ConfigService,
  ) {}

  async uploadFile(file: Express.Multer.File, userId: string, folder?: string) {
    if (!file) {
      throw new BadRequestException('No file uploaded');
    }

    const uploadPath = this.configService.get('UPLOAD_PATH', './uploads');
    const uploadDir = folder ? path.join(uploadPath, folder) : uploadPath;

    // Ensure directory exists
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    // Generate unique filename
    const fileExtension = path.extname(file.originalname);
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}${fileExtension}`;
    const filePath = path.join(uploadDir, fileName);

    // Save file
    fs.writeFileSync(filePath, file.buffer);

    // Create relative URL
    const relativeUrl = folder ? `/uploads/${folder}/${fileName}` : `/uploads/${fileName}`;

    // Save to database
    return this.prisma.mediaFile.create({
      data: {
        fileName: file.originalname,
        url: relativeUrl,
        folder: folder || null,
        uploadedBy: userId,
      },
      include: {
        uploader: {
          select: {
            id: true,
            email: true,
            role: true,
          },
        },
      },
    });
  }

  async create(createMediaFileDto: CreateMediaFileDto, userId: string) {
    return this.prisma.mediaFile.create({
      data: {
        ...createMediaFileDto,
        uploadedBy: userId,
      },
      include: {
        uploader: {
          select: {
            id: true,
            email: true,
            role: true,
          },
        },
      },
    });
  }

  async findAll() {
    return this.prisma.mediaFile.findMany({
      include: {
        uploader: {
          select: {
            id: true,
            email: true,
            role: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findOne(id: string) {
    const mediaFile = await this.prisma.mediaFile.findUnique({
      where: { id },
      include: {
        uploader: {
          select: {
            id: true,
            email: true,
            role: true,
          },
        },
      },
    });

    if (!mediaFile) {
      throw new NotFoundException('Media file not found');
    }

    return mediaFile;
  }

  async update(id: string, updateMediaFileDto: UpdateMediaFileDto) {
    await this.findOne(id);

    return this.prisma.mediaFile.update({
      where: { id },
      data: updateMediaFileDto,
      include: {
        uploader: {
          select: {
            id: true,
            email: true,
            role: true,
          },
        },
      },
    });
  }

  async remove(id: string) {
    const mediaFile = await this.findOne(id);

    // Delete physical file
    const uploadPath = this.configService.get('UPLOAD_PATH', './uploads');
    const filePath = path.join(uploadPath, mediaFile.url.replace('/uploads/', ''));
    
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    // Delete from database
    return this.prisma.mediaFile.delete({
      where: { id },
    });
  }
}

