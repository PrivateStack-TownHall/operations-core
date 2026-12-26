import { Injectable } from '@nestjs/common';

import { appScope } from '../../../common/scope/app-scope';
import { PrismaService } from '../../../prisma/prisma.service';

@Injectable()
export class PublicNotificationsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    const data = await this.prisma.notification.findMany({
      where: appScope,
      include: {
        recipient: {
          select: {
            id: true,
            fullName: true,
            email: true,
            role: true,
          },
        },
        actor: {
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
    const data = await this.prisma.notification.findFirst({
      where: {
        id,
        ...appScope,
      },
      include: {
        recipient: {
          select: {
            id: true,
            fullName: true,
            email: true,
            role: true,
          },
        },
        actor: {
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
