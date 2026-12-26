import { Injectable } from '@nestjs/common';

import { PrismaService } from '../../../prisma/prisma.service';

@Injectable()
export class PublicMovementsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    const data = await this.prisma.movement.findMany({
      include: {
        stock: { include: { product: true, warehouse: true } },
      },
      orderBy: { createdAt: 'desc' },
    });

    return {
      data,
    };
  }

  async findOne(id: string) {
    const data = await this.prisma.movement.findUnique({
      where: { id },
      include: {
        stock: { include: { product: true, warehouse: true } },
      },
    });

    return {
      data,
    };
  }
}
