import { Injectable } from '@nestjs/common';

import { PrismaService } from '../../../prisma/prisma.service';

@Injectable()
export class PublicStocksService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    const data = await this.prisma.stock.findMany({
      include: {
        warehouse: true,
        location: true,
        product: true,
      },
      orderBy: { createdAt: 'desc' },
    });

    return {
      data,
    };
  }

  async findOne(id: string) {
    const data = await this.prisma.stock.findUnique({
      where: { id },
      include: {
        warehouse: true,
        location: true,
        product: true,
      },
    });

    return {
      data,
    };
  }
}
