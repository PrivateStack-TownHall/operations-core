import { Module } from '@nestjs/common';

import { PrismaModule } from '../../../prisma/prisma.module';
import { PublicDependentsController } from './public-dependents.controller';
import { PublicDependentsService } from './public-dependents.service';

@Module({
  imports: [PrismaModule],
  controllers: [PublicDependentsController],
  providers: [PublicDependentsService],
})
export class PublicDependentsModule {}
