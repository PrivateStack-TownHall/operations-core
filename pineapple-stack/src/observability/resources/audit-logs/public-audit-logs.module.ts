import { Module } from '@nestjs/common';

import { PrismaModule } from '../../../prisma/prisma.module';
import { PublicAuditLogsController } from './public-audit-logs.controller';
import { PublicAuditLogsService } from './public-audit-logs.service';

@Module({
  imports: [PrismaModule],
  controllers: [PublicAuditLogsController],
  providers: [PublicAuditLogsService],
})
export class PublicAuditLogsModule {}
