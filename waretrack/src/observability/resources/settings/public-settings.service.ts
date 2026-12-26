import { Injectable } from '@nestjs/common';

import { PrismaService } from '../../../prisma/prisma.service';

@Injectable()
export class PublicSettingsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    const data = await this.prisma.setting.findMany({
      orderBy: { createdAt: 'desc' },
    });

    return {
      data,
    };
  }

  async findOne(id: string) {
    const data = await this.prisma.setting.findUnique({
      where: { id },
    });

    return {
      data,
    };
  }
}
