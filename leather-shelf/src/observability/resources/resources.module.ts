import { Module } from '@nestjs/common';

import { PublicBooksModule } from './books/public-books.module';
import { PublicReviewsModule } from './reviews/public-reviews.module';
import { PublicAuthorsModule } from './authors/public-authors.module';
import { PublicPublishersModule } from './publishers/public-publishers.module';
import { PublicGenresModule } from './genres/public-genres.module';
import { PublicAuditLogsModule } from './audit-logs/public-audit-logs.module';

@Module({
  imports: [
    PublicBooksModule,
    PublicReviewsModule,
    PublicAuthorsModule,
    PublicPublishersModule,
    PublicGenresModule,
    PublicAuditLogsModule,
  ],
})
export class ResourcesModule {}
