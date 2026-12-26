import { Module } from '@nestjs/common';

import { PublicThreadsModule } from './threads/public-threads.module';
import { PublicThreadCommentsModule } from './thread-comments/public-thread-comments.module';
import { PublicThreadLikesModule } from './thread-likes/public-thread-likes.module';
import { PublicThreadStarsModule } from './thread-stars/public-thread-stars.module';
import { PublicNotificationsModule } from './notifications/public-notifications.module';
import { PublicAuditLogsModule } from './audit-logs/public-audit-logs.module';

@Module({
  imports: [
    PublicThreadsModule,
    PublicThreadCommentsModule,
    PublicThreadLikesModule,
    PublicThreadStarsModule,
    PublicNotificationsModule,
    PublicAuditLogsModule,
  ],
})
export class ResourcesModule {}
