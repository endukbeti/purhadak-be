import { MulterOptions } from '@nestjs/platform-express/multer/interfaces/multer-options.interface';
import { ConfigService } from '@nestjs/config';

export const multerConfig = (configService: ConfigService): MulterOptions => ({
  limits: {
    fileSize: parseInt(configService.get('MAX_FILE_SIZE', '10485760')), // 10MB default
  },
  fileFilter: (req, file, callback) => {
    // Allow common image and document types
    const allowedMimes = [
      'image/jpeg',
      'image/png',
      'image/gif',
      'image/webp',
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/vnd.ms-excel',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'text/plain',
    ];

    if (allowedMimes.includes(file.mimetype)) {
      callback(null, true);
    } else {
      callback(new Error('File type not allowed'), false);
    }
  },
});

