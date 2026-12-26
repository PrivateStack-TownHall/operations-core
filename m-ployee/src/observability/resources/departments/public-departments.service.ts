import { Injectable } from '@nestjs/common';

import { PrismaService } from '../../../prisma/prisma.service';

@Injectable()
export class PublicDepartmentsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    const data = await this.prisma.department.findMany({
      include: {
        location: true,
        _count: { select: { employees: true } },
      },
      orderBy: { createdAt: 'desc' },
    });

    return {
      data,
    };
  }

  async findOne(id: string) {
    const data = await this.prisma.department.findUnique({
      where: { id },
      include: {
        location: true,
        _count: { select: { employees: true } },
      },
    });

    return {
      data,
    };
  }
}
