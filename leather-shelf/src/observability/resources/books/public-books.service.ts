import { Injectable } from '@nestjs/common';

import { PrismaService } from '../../../prisma/prisma.service';

@Injectable()
export class PublicBooksService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    const data = await this.prisma.book.findMany({
      include: {
        publisher: true,
        authors: { include: { author: true } },
        genres: { include: { genre: true } },
        _count: { select: { reviews: true } },
      },
      orderBy: { createdAt: 'desc' },
    });

    return {
      data,
    };
  }

  async findOne(id: string) {
    const data = await this.prisma.book.findUnique({
      where: { id },
      include: {
        publisher: true,
        authors: { include: { author: true } },
        genres: { include: { genre: true } },
        _count: { select: { reviews: true } },
      },
    });

    return {
      data,
    };
  }
}
