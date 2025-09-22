import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { YoutubeService } from './youtube.service';
import { CreateYouTubeQueueDto } from './dto/create-youtube-queue.dto';
import { UpdateYouTubeQueueDto } from './dto/update-youtube-queue.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '@prisma/client';

@ApiTags('YouTube')
@Controller('youtube')
export class YoutubeController {
  constructor(private readonly youtubeService: YoutubeService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPERUSER, Role.MARKETING)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a new YouTube queue item (SUPERUSER/MARKETING only)' })
  @ApiResponse({ status: 201, description: 'YouTube queue item created successfully' })
  @ApiResponse({ status: 403, description: 'Forbidden - SUPERUSER/MARKETING role required' })
  create(@Body() createYouTubeQueueDto: CreateYouTubeQueueDto) {
    return this.youtubeService.create(createYouTubeQueueDto);
  }

  @Get()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPERUSER, Role.MARKETING)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get all YouTube queue items (SUPERUSER/MARKETING only)' })
  @ApiResponse({ status: 200, description: 'List of YouTube queue items' })
  @ApiResponse({ status: 403, description: 'Forbidden - SUPERUSER/MARKETING role required' })
  findAll() {
    return this.youtubeService.findAll();
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPERUSER, Role.MARKETING)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get YouTube queue item by ID (SUPERUSER/MARKETING only)' })
  @ApiResponse({ status: 200, description: 'YouTube queue item found' })
  @ApiResponse({ status: 404, description: 'YouTube queue item not found' })
  @ApiResponse({ status: 403, description: 'Forbidden - SUPERUSER/MARKETING role required' })
  findOne(@Param('id') id: string) {
    return this.youtubeService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPERUSER, Role.MARKETING)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update YouTube queue item (SUPERUSER/MARKETING only)' })
  @ApiResponse({ status: 200, description: 'YouTube queue item updated successfully' })
  @ApiResponse({ status: 404, description: 'YouTube queue item not found' })
  @ApiResponse({ status: 403, description: 'Forbidden - SUPERUSER/MARKETING role required' })
  update(@Param('id') id: string, @Body() updateYouTubeQueueDto: UpdateYouTubeQueueDto) {
    return this.youtubeService.update(id, updateYouTubeQueueDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPERUSER, Role.MARKETING)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete YouTube queue item (SUPERUSER/MARKETING only)' })
  @ApiResponse({ status: 200, description: 'YouTube queue item deleted successfully' })
  @ApiResponse({ status: 404, description: 'YouTube queue item not found' })
  @ApiResponse({ status: 403, description: 'Forbidden - SUPERUSER/MARKETING role required' })
  remove(@Param('id') id: string) {
    return this.youtubeService.remove(id);
  }
}
