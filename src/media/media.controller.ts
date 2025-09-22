import { 
  Controller, 
  Get, 
  Post, 
  Body, 
  Patch, 
  Param, 
  Delete, 
  UseGuards, 
  UseInterceptors, 
  UploadedFile,
  Query
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ConfigService } from '@nestjs/config';
import { multerConfig } from './multer.config';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth, ApiConsumes } from '@nestjs/swagger';
import { MediaService } from './media.service';
import { CreateMediaFileDto } from './dto/create-media-file.dto';
import { UpdateMediaFileDto } from './dto/update-media-file.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { Role } from '@prisma/client';

@ApiTags('Media')
@Controller('media')
export class MediaController {
  constructor(
    private readonly mediaService: MediaService,
    private readonly configService: ConfigService,
  ) {}

  @Post('upload')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPERUSER, Role.EDITOR, Role.MARKETING)
  @UseInterceptors(FileInterceptor('file'))
  @ApiBearerAuth()
  @ApiConsumes('multipart/form-data')
  @ApiOperation({ summary: 'Upload a media file (SUPERUSER/EDITOR/MARKETING only)' })
  @ApiResponse({ status: 201, description: 'File uploaded successfully' })
  @ApiResponse({ status: 403, description: 'Forbidden - Required role not found' })
  async uploadFile(
    @UploadedFile() file: Express.Multer.File,
    @CurrentUser() user: any,
    @Query('folder') folder?: string,
  ) {
    return this.mediaService.uploadFile(file, user.id, folder);
  }

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPERUSER, Role.EDITOR, Role.MARKETING)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a new media file record (SUPERUSER/EDITOR/MARKETING only)' })
  @ApiResponse({ status: 201, description: 'Media file created successfully' })
  @ApiResponse({ status: 403, description: 'Forbidden - Required role not found' })
  create(@Body() createMediaFileDto: CreateMediaFileDto, @CurrentUser() user: any) {
    return this.mediaService.create(createMediaFileDto, user.id);
  }

  @Get()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPERUSER, Role.EDITOR, Role.MARKETING)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get all media files (SUPERUSER/EDITOR/MARKETING only)' })
  @ApiResponse({ status: 200, description: 'List of media files' })
  @ApiResponse({ status: 403, description: 'Forbidden - Required role not found' })
  findAll() {
    return this.mediaService.findAll();
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPERUSER, Role.EDITOR, Role.MARKETING)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get media file by ID (SUPERUSER/EDITOR/MARKETING only)' })
  @ApiResponse({ status: 200, description: 'Media file found' })
  @ApiResponse({ status: 404, description: 'Media file not found' })
  @ApiResponse({ status: 403, description: 'Forbidden - Required role not found' })
  findOne(@Param('id') id: string) {
    return this.mediaService.findOne(id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPERUSER, Role.EDITOR, Role.MARKETING)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update media file (SUPERUSER/EDITOR/MARKETING only)' })
  @ApiResponse({ status: 200, description: 'Media file updated successfully' })
  @ApiResponse({ status: 404, description: 'Media file not found' })
  @ApiResponse({ status: 403, description: 'Forbidden - Required role not found' })
  update(@Param('id') id: string, @Body() updateMediaFileDto: UpdateMediaFileDto) {
    return this.mediaService.update(id, updateMediaFileDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPERUSER, Role.EDITOR, Role.MARKETING)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete media file (SUPERUSER/EDITOR/MARKETING only)' })
  @ApiResponse({ status: 200, description: 'Media file deleted successfully' })
  @ApiResponse({ status: 404, description: 'Media file not found' })
  @ApiResponse({ status: 403, description: 'Forbidden - Required role not found' })
  remove(@Param('id') id: string) {
    return this.mediaService.remove(id);
  }
}
