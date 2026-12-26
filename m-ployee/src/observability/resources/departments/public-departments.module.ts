import { Module } from '@nestjs/common';

import { PrismaModule } from '../../../prisma/prisma.module';
import { PublicDepartmentsController } from './public-departments.controller';
import { PublicDepartmentsService } from './public-departments.service';

@Module({
  imports: [PrismaModule],
  controllers: [PublicDepartmentsController],
  providers: [PublicDepartmentsService],
})
export class PublicDepartmentsModule {}
