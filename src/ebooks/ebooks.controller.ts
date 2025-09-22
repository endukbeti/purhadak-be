import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { EbooksService } from './ebooks.service';
import { CreateEbookDto } from './dto/create-ebook.dto';
import { UpdateEbookDto } from './dto/update-ebook.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '@prisma/client';

@ApiTags('Ebooks')
@Controller('ebooks')
export class EbooksController {
  constructor(private readonly ebooksService: EbooksService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPERUSER, Role.EDITOR)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a new ebook (SUPERUSER/EDITOR only)' })
  @ApiResponse({ status: 201, description: 'Ebook created successfully' })
  @ApiResponse({ status: 403, description: 'Forbidden - SUPERUSER/EDITOR role required' })
  create(@Body() createEbookDto: CreateEbookDto) {
    return this.ebooksService.create(createEbookDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all ebooks' })
  @ApiResponse({ status: 200, description: 'List of ebooks' })
  findAll() {
    return this.ebooksService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get ebook by ID' })
  @ApiResponse({ status: 200, description: 'Ebook found' })
  @ApiResponse({ status: 404, description: 'Ebook not found' })
  findOne(@Param('id') id: string) {
    return this.ebooksService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPERUSER, Role.EDITOR)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update ebook (SUPERUSER/EDITOR only)' })
  @ApiResponse({ status: 200, description: 'Ebook updated successfully' })
  @ApiResponse({ status: 404, description: 'Ebook not found' })
  @ApiResponse({ status: 403, description: 'Forbidden - SUPERUSER/EDITOR role required' })
  update(@Param('id') id: string, @Body() updateEbookDto: UpdateEbookDto) {
    return this.ebooksService.update(id, updateEbookDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPERUSER, Role.EDITOR)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete ebook (SUPERUSER/EDITOR only)' })
  @ApiResponse({ status: 200, description: 'Ebook deleted successfully' })
  @ApiResponse({ status: 404, description: 'Ebook not found' })
  @ApiResponse({ status: 403, description: 'Forbidden - SUPERUSER/EDITOR role required' })
  remove(@Param('id') id: string) {
    return this.ebooksService.remove(id);
  }
}
