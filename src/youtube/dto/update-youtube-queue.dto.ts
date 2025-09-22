import { PartialType } from '@nestjs/swagger';
import { CreateYouTubeQueueDto } from './create-youtube-queue.dto';

export class UpdateYouTubeQueueDto extends PartialType(CreateYouTubeQueueDto) {}

