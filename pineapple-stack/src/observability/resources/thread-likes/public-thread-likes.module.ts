import { Module } from '@nestjs/common';

import { PrismaModule } from '../../../prisma/prisma.module';
import { PublicThreadLikesController } from './public-thread-likes.controller';
import { PublicThreadLikesService } from './public-thread-likes.service';

@Module({
  imports: [PrismaModule],
  controllers: [PublicThreadLikesController],
  providers: [PublicThreadLikesService],
})
export class PublicThreadLikesModule {}
