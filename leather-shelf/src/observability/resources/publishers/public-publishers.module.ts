import { Module } from '@nestjs/common';

import { PrismaModule } from '../../../prisma/prisma.module';
import { PublicPublishersController } from './public-publishers.controller';
import { PublicPublishersService } from './public-publishers.service';

@Module({
  imports: [PrismaModule],
  controllers: [PublicPublishersController],
  providers: [PublicPublishersService],
})
export class PublicPublishersModule {}
