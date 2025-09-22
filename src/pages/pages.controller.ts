import { Controller, Get, Post, Body, Patch, Param, Delete, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { PagesService } from './pages.service';
import { CreatePageDto } from './dto/create-page.dto';
import { UpdatePageDto } from './dto/update-page.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role, PageType } from '@prisma/client';

@ApiTags('Pages')
@Controller('pages')
export class PagesController {
  constructor(private readonly pagesService: PagesService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPERUSER, Role.EDITOR)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a new page (SUPERUSER/EDITOR only)' })
  @ApiResponse({ status: 201, description: 'Page created successfully' })
  @ApiResponse({ status: 403, description: 'Forbidden - SUPERUSER/EDITOR role required' })
  create(@Body() createPageDto: CreatePageDto) {
    return this.pagesService.create(createPageDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all pages or filter by type' })
  @ApiQuery({ name: 'type', enum: PageType, required: false })
  @ApiResponse({ status: 200, description: 'List of pages' })
  findAll(@Query('type') type?: PageType) {
    return this.pagesService.findAll(type);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get page by ID' })
  @ApiResponse({ status: 200, description: 'Page found' })
  @ApiResponse({ status: 404, description: 'Page not found' })
  findOne(@Param('id') id: string) {
    return this.pagesService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPERUSER, Role.EDITOR)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update page (SUPERUSER/EDITOR only)' })
  @ApiResponse({ status: 200, description: 'Page updated successfully' })
  @ApiResponse({ status: 404, description: 'Page not found' })
  @ApiResponse({ status: 403, description: 'Forbidden - SUPERUSER/EDITOR role required' })
  update(@Param('id') id: string, @Body() updatePageDto: UpdatePageDto) {
    return this.pagesService.update(id, updatePageDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPERUSER, Role.EDITOR)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete page (SUPERUSER/EDITOR only)' })
  @ApiResponse({ status: 200, description: 'Page deleted successfully' })
  @ApiResponse({ status: 404, description: 'Page not found' })
  @ApiResponse({ status: 403, description: 'Forbidden - SUPERUSER/EDITOR role required' })
  remove(@Param('id') id: string) {
    return this.pagesService.remove(id);
  }
}
