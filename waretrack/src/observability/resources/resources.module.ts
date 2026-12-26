import { Module } from '@nestjs/common';

import { PublicStocksModule } from './stocks/public-stocks.module';
import { PublicMovementsModule } from './movements/public-movements.module';
import { PublicPurchasesModule } from './purchases/public-purchases.module';
import { PublicTransfersModule } from './transfers/public-transfers.module';
import { PublicSettingsModule } from './settings/public-settings.module';
import { PublicAuditLogsModule } from './audit-logs/public-audit-logs.module';

@Module({
  imports: [
    PublicStocksModule,
    PublicMovementsModule,
    PublicPurchasesModule,
    PublicTransfersModule,
    PublicSettingsModule,
    PublicAuditLogsModule,
  ],
})
export class ResourcesModule {}
