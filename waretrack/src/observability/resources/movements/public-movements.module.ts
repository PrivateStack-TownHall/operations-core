import { Module } from '@nestjs/common';

import { PrismaModule } from '../../../prisma/prisma.module';
import { PublicMovementsController } from './public-movements.controller';
import { PublicMovementsService } from './public-movements.service';

@Module({
  imports: [PrismaModule],
  controllers: [PublicMovementsController],
  providers: [PublicMovementsService],
})
export class PublicMovementsModule {}
