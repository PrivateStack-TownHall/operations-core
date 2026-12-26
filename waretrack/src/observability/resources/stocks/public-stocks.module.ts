import { Module } from '@nestjs/common';

import { PrismaModule } from '../../../prisma/prisma.module';
import { PublicStocksController } from './public-stocks.controller';
import { PublicStocksService } from './public-stocks.service';

@Module({
  imports: [PrismaModule],
  controllers: [PublicStocksController],
  providers: [PublicStocksService],
})
export class PublicStocksModule {}
