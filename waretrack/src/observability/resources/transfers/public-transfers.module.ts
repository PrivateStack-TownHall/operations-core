import { Module } from '@nestjs/common';

import { PrismaModule } from '../../../prisma/prisma.module';
import { PublicTransfersController } from './public-transfers.controller';
import { PublicTransfersService } from './public-transfers.service';

@Module({
  imports: [PrismaModule],
  controllers: [PublicTransfersController],
  providers: [PublicTransfersService],
})
export class PublicTransfersModule {}
