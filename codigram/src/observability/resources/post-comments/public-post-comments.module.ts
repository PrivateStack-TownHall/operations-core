import { Module } from '@nestjs/common';

import { PrismaModule } from '../../../prisma/prisma.module';
import { PublicPostCommentsController } from './public-post-comments.controller';
import { PublicPostCommentsService } from './public-post-comments.service';

@Module({
  imports: [PrismaModule],
  controllers: [PublicPostCommentsController],
  providers: [PublicPostCommentsService],
})
export class PublicPostCommentsModule {}
