import { Module } from '@nestjs/common';

import { PrismaModule } from '../../../prisma/prisma.module';
import { PublicThreadsController } from './public-threads.controller';
import { PublicThreadsService } from './public-threads.service';

@Module({
  imports: [PrismaModule],
  controllers: [PublicThreadsController],
  providers: [PublicThreadsService],
})
export class PublicThreadsModule {}
