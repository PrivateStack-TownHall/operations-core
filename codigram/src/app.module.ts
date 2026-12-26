import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';

import { PrismaModule } from './prisma/prisma.module';

import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { AuditLogsModule } from './audit-logs/audit-logs.module';
import { ActivitiesModule } from './observability/activities/activities.module';
import { MonitoringModule } from './observability/monitoring/monitoring.module';
import { HealthModule } from './observability/health/health.module';
import { StatsModule } from './observability/stats/stats.module';
import { ResourcesModule } from './observability/resources/resources.module';

import { PostCategoriesModule } from './post-categories/post-categories.module';
import { PostsModule } from './posts/posts.module';
import { PostCommentsModule } from './post-comments/post-comments.module';
import { PostLikesModule } from './post-likes/post-likes.module';
import { NotificationsModule } from './notifications/notifications.module';

@Module({
  imports: [
    PrismaModule,

    UsersModule,
    AuthModule,

    PostCategoriesModule,
    PostsModule,
    PostCommentsModule,
    PostLikesModule,
    NotificationsModule,

    AuditLogsModule,
    HealthModule,
    StatsModule,
    ActivitiesModule,
    MonitoringModule,
    ResourcesModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
