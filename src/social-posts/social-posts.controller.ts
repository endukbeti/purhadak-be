import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { SocialPostsService } from './social-posts.service';
import { CreateSocialPostDto } from './dto/create-social-post.dto';
import { UpdateSocialPostDto } from './dto/update-social-post.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { Role } from '@prisma/client';

@ApiTags('Social Posts')
@Controller('social-posts')
export class SocialPostsController {
  constructor(private readonly socialPostsService: SocialPostsService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPERUSER, Role.MARKETING)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a new social post (SUPERUSER/MARKETING only)' })
  @ApiResponse({ status: 201, description: 'Social post created successfully' })
  @ApiResponse({ status: 403, description: 'Forbidden - SUPERUSER/MARKETING role required' })
  create(@Body() createSocialPostDto: CreateSocialPostDto, @CurrentUser() user: any) {
    return this.socialPostsService.create(createSocialPostDto, user.id);
  }

  @Get()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPERUSER, Role.MARKETING)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get all social posts (SUPERUSER/MARKETING only)' })
  @ApiResponse({ status: 200, description: 'List of social posts' })
  @ApiResponse({ status: 403, description: 'Forbidden - SUPERUSER/MARKETING role required' })
  findAll() {
    return this.socialPostsService.findAll();
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPERUSER, Role.MARKETING)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get social post by ID (SUPERUSER/MARKETING only)' })
  @ApiResponse({ status: 200, description: 'Social post found' })
  @ApiResponse({ status: 404, description: 'Social post not found' })
  @ApiResponse({ status: 403, description: 'Forbidden - SUPERUSER/MARKETING role required' })
  findOne(@Param('id') id: string) {
    return this.socialPostsService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPERUSER, Role.MARKETING)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update social post (SUPERUSER/MARKETING only)' })
  @ApiResponse({ status: 200, description: 'Social post updated successfully' })
  @ApiResponse({ status: 404, description: 'Social post not found' })
  @ApiResponse({ status: 403, description: 'Forbidden - SUPERUSER/MARKETING role required' })
  update(@Param('id') id: string, @Body() updateSocialPostDto: UpdateSocialPostDto) {
    return this.socialPostsService.update(id, updateSocialPostDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPERUSER, Role.MARKETING)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete social post (SUPERUSER/MARKETING only)' })
  @ApiResponse({ status: 200, description: 'Social post deleted successfully' })
  @ApiResponse({ status: 404, description: 'Social post not found' })
  @ApiResponse({ status: 403, description: 'Forbidden - SUPERUSER/MARKETING role required' })
  remove(@Param('id') id: string) {
    return this.socialPostsService.remove(id);
  }
}
