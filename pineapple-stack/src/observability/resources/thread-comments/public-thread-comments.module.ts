import { Module } from '@nestjs/common';

import { PrismaModule } from '../../../prisma/prisma.module';
import { PublicThreadCommentsController } from './public-thread-comments.controller';
import { PublicThreadCommentsService } from './public-thread-comments.service';

@Module({
  imports: [PrismaModule],
  controllers: [PublicThreadCommentsController],
  providers: [PublicThreadCommentsService],
})
export class PublicThreadCommentsModule {}
