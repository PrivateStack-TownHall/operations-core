import { Module } from '@nestjs/common';

import { PrismaModule } from '../../../prisma/prisma.module';
import { PublicEmployeeProfilesController } from './public-employee-profiles.controller';
import { PublicEmployeeProfilesService } from './public-employee-profiles.service';

@Module({
  imports: [PrismaModule],
  controllers: [PublicEmployeeProfilesController],
  providers: [PublicEmployeeProfilesService],
})
export class PublicEmployeeProfilesModule {}
