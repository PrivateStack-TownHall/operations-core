import { Module } from '@nestjs/common';

import { PrismaModule } from '../../../prisma/prisma.module';
import { PublicAuthorsController } from './public-authors.controller';
import { PublicAuthorsService } from './public-authors.service';

@Module({
  imports: [PrismaModule],
  controllers: [PublicAuthorsController],
  providers: [PublicAuthorsService],
})
export class PublicAuthorsModule {}
