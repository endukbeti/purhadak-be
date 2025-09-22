import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { DonationsService } from './donations.service';
import { CreateDonationDto } from './dto/create-donation.dto';
import { UpdateDonationDto } from './dto/update-donation.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '@prisma/client';

@ApiTags('Donations')
@Controller('donations')
export class DonationsController {
  constructor(private readonly donationsService: DonationsService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPERUSER, Role.EDITOR)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a new donation (SUPERUSER/EDITOR only)' })
  @ApiResponse({ status: 201, description: 'Donation created successfully' })
  @ApiResponse({ status: 403, description: 'Forbidden - SUPERUSER/EDITOR role required' })
  create(@Body() createDonationDto: CreateDonationDto) {
    return this.donationsService.create(createDonationDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all donations' })
  @ApiResponse({ status: 200, description: 'List of donations' })
  findAll() {
    return this.donationsService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get donation by ID' })
  @ApiResponse({ status: 200, description: 'Donation found' })
  @ApiResponse({ status: 404, description: 'Donation not found' })
  findOne(@Param('id') id: string) {
    return this.donationsService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPERUSER, Role.EDITOR)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update donation (SUPERUSER/EDITOR only)' })
  @ApiResponse({ status: 200, description: 'Donation updated successfully' })
  @ApiResponse({ status: 404, description: 'Donation not found' })
  @ApiResponse({ status: 403, description: 'Forbidden - SUPERUSER/EDITOR role required' })
  update(@Param('id') id: string, @Body() updateDonationDto: UpdateDonationDto) {
    return this.donationsService.update(id, updateDonationDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPERUSER, Role.EDITOR)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete donation (SUPERUSER/EDITOR only)' })
  @ApiResponse({ status: 200, description: 'Donation deleted successfully' })
  @ApiResponse({ status: 404, description: 'Donation not found' })
  @ApiResponse({ status: 403, description: 'Forbidden - SUPERUSER/EDITOR role required' })
  remove(@Param('id') id: string) {
    return this.donationsService.remove(id);
  }
}
