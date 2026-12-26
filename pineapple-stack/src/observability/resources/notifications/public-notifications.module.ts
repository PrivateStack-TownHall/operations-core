import { Module } from '@nestjs/common';

import { PrismaModule } from '../../../prisma/prisma.module';
import { PublicNotificationsController } from './public-notifications.controller';
import { PublicNotificationsService } from './public-notifications.service';

@Module({
  imports: [PrismaModule],
  controllers: [PublicNotificationsController],
  providers: [PublicNotificationsService],
})
export class PublicNotificationsModule {}
