import { Module } from '@nestjs/common';

import { PrismaModule } from '../../../prisma/prisma.module';
import { PublicThreadStarsController } from './public-thread-stars.controller';
import { PublicThreadStarsService } from './public-thread-stars.service';

@Module({
  imports: [PrismaModule],
  controllers: [PublicThreadStarsController],
  providers: [PublicThreadStarsService],
})
export class PublicThreadStarsModule {}
