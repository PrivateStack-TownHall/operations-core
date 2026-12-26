import { Injectable } from '@nestjs/common';

import { PrismaService } from '../../../prisma/prisma.service';

@Injectable()
export class PublicGenresService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    const data = await this.prisma.genre.findMany({
      include: {
        _count: { select: { books: true } },
      },
      orderBy: { createdAt: 'desc' },
    });

    return {
      data,
    };
  }

  async findOne(id: string) {
    const data = await this.prisma.genre.findUnique({
      where: { id },
      include: {
        _count: { select: { books: true } },
      },
    });

    return {
      data,
    };
  }
}
