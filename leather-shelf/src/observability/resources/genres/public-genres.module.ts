import { Module } from '@nestjs/common';

import { PrismaModule } from '../../../prisma/prisma.module';
import { PublicGenresController } from './public-genres.controller';
import { PublicGenresService } from './public-genres.service';

@Module({
  imports: [PrismaModule],
  controllers: [PublicGenresController],
  providers: [PublicGenresService],
})
export class PublicGenresModule {}
