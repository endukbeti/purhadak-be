import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { LeadsService } from './leads.service';
import { CreateLeadDto } from './dto/create-lead.dto';
import { UpdateLeadDto } from './dto/update-lead.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '@prisma/client';

@ApiTags('Leads')
@Controller('leads')
export class LeadsController {
  constructor(private readonly leadsService: LeadsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new lead (public endpoint)' })
  @ApiResponse({ status: 201, description: 'Lead created successfully' })
  create(@Body() createLeadDto: CreateLeadDto) {
    return this.leadsService.create(createLeadDto);
  }

  @Get()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPERUSER, Role.EDITOR, Role.MARKETING)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get all leads (SUPERUSER/EDITOR/MARKETING only)' })
  @ApiResponse({ status: 200, description: 'List of leads' })
  @ApiResponse({ status: 403, description: 'Forbidden - Required role not found' })
  findAll() {
    return this.leadsService.findAll();
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPERUSER, Role.EDITOR, Role.MARKETING)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get lead by ID (SUPERUSER/EDITOR/MARKETING only)' })
  @ApiResponse({ status: 200, description: 'Lead found' })
  @ApiResponse({ status: 404, description: 'Lead not found' })
  @ApiResponse({ status: 403, description: 'Forbidden - Required role not found' })
  findOne(@Param('id') id: string) {
    return this.leadsService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPERUSER, Role.EDITOR, Role.MARKETING)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update lead (SUPERUSER/EDITOR/MARKETING only)' })
  @ApiResponse({ status: 200, description: 'Lead updated successfully' })
  @ApiResponse({ status: 404, description: 'Lead not found' })
  @ApiResponse({ status: 403, description: 'Forbidden - Required role not found' })
  update(@Param('id') id: string, @Body() updateLeadDto: UpdateLeadDto) {
    return this.leadsService.update(id, updateLeadDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPERUSER, Role.EDITOR)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete lead (SUPERUSER/EDITOR only)' })
  @ApiResponse({ status: 200, description: 'Lead deleted successfully' })
  @ApiResponse({ status: 404, description: 'Lead not found' })
  @ApiResponse({ status: 403, description: 'Forbidden - SUPERUSER/EDITOR role required' })
  remove(@Param('id') id: string) {
    return this.leadsService.remove(id);
  }
}
