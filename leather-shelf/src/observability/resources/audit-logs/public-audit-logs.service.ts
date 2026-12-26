import { Injectable } from '@nestjs/common';

import { appScope } from '../../../common/scope/app-scope';
import { PrismaService } from '../../../prisma/prisma.service';

@Injectable()
export class PublicAuditLogsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    const data = await this.prisma.auditLog.findMany({
      where: appScope,
      include: {
        user: {
          select: {
            id: true,
            fullName: true,
            email: true,
            role: true,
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
    const data = await this.prisma.auditLog.findFirst({
      where: {
        id,
        ...appScope,
      },
      include: {
        user: {
          select: {
            id: true,
            fullName: true,
            email: true,
            role: true,
          },
        },
      },
    });

    return {
      data,
    };
  }
}
