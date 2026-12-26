import { Injectable } from '@nestjs/common';

import { PrismaService } from '../../../prisma/prisma.service';

@Injectable()
export class PublicPublishersService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    const data = await this.prisma.publisher.findMany({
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
    const data = await this.prisma.publisher.findUnique({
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
