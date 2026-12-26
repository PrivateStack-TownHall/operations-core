import { Module } from '@nestjs/common';

import { PrismaModule } from '../../../prisma/prisma.module';
import { PublicPostsController } from './public-posts.controller';
import { PublicPostsService } from './public-posts.service';

@Module({
  imports: [PrismaModule],
  controllers: [PublicPostsController],
  providers: [PublicPostsService],
})
export class PublicPostsModule {}
