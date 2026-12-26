import { Module } from '@nestjs/common';

import { PrismaModule } from '../../../prisma/prisma.module';
import { PublicPostLikesController } from './public-post-likes.controller';
import { PublicPostLikesService } from './public-post-likes.service';

@Module({
  imports: [PrismaModule],
  controllers: [PublicPostLikesController],
  providers: [PublicPostLikesService],
})
export class PublicPostLikesModule {}
