import { Injectable } from '@nestjs/common';

import { PrismaService } from '../../../prisma/prisma.service';

@Injectable()
export class PublicDependentsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    const data = await this.prisma.dependent.findMany({
      include: {
        employee: {
          select: {
            id: true,
            userId: true,
            user: {
          select: {
            id: true,
            fullName: true,
            email: true,
            role: true,
          },
        },
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return {
      data,
    };
  }

  async findOne(id: string) {
    const data = await this.prisma.dependent.findUnique({
      where: { id },
      include: {
        employee: {
          select: {
            id: true,
            userId: true,
            user: {
          select: {
            id: true,
            fullName: true,
            email: true,
            role: true,
          },
        },
          },
        },
      },
    });

    return {
      data,
    };
  }
}
