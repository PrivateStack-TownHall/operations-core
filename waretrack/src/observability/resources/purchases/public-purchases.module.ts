import { Module } from '@nestjs/common';

import { PrismaModule } from '../../../prisma/prisma.module';
import { PublicPurchasesController } from './public-purchases.controller';
import { PublicPurchasesService } from './public-purchases.service';

@Module({
  imports: [PrismaModule],
  controllers: [PublicPurchasesController],
  providers: [PublicPurchasesService],
})
export class PublicPurchasesModule {}
