import { Module } from '@nestjs/common';

import { PrismaModule } from '../../../prisma/prisma.module';
import { PublicSettingsController } from './public-settings.controller';
import { PublicSettingsService } from './public-settings.service';

@Module({
  imports: [PrismaModule],
  controllers: [PublicSettingsController],
  providers: [PublicSettingsService],
})
export class PublicSettingsModule {}
