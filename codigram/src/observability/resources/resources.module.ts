import { Module } from '@nestjs/common';

import { PublicPostsModule } from './posts/public-posts.module';
import { PublicPostCommentsModule } from './post-comments/public-post-comments.module';
import { PublicPostLikesModule } from './post-likes/public-post-likes.module';
import { PublicNotificationsModule } from './notifications/public-notifications.module';
import { PublicAuditLogsModule } from './audit-logs/public-audit-logs.module';

@Module({
  imports: [
    PublicPostsModule,
    PublicPostCommentsModule,
    PublicPostLikesModule,
    PublicNotificationsModule,
    PublicAuditLogsModule,
  ],
})
export class ResourcesModule {}
