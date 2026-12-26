import { Module } from '@nestjs/common';

import { PrismaModule } from '../../../prisma/prisma.module';
import { PublicBooksController } from './public-books.controller';
import { PublicBooksService } from './public-books.service';

@Module({
  imports: [PrismaModule],
  controllers: [PublicBooksController],
  providers: [PublicBooksService],
})
export class PublicBooksModule {}
