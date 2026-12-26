import { Test, TestingModule } from '@nestjs/testing';

import { PublicNotificationsService } from './public-notifications.service';
import { appScope } from '../../../common/scope/app-scope';
import { PrismaService } from '../../../prisma/prisma.service';

describe('PublicNotificationsService', () => {
  let service: PublicNotificationsService;
  let prisma: { notification: { findMany: jest.Mock; findFirst: jest.Mock } };

  beforeEach(async () => {
    prisma = { notification: { findMany: jest.fn(), findFirst: jest.fn() } };

    const module: TestingModule = await Test.createTestingModule({
      providers: [PublicNotificationsService, { provide: PrismaService, useValue: prisma }],
    }).compile();

    service = module.get<PublicNotificationsService>(PublicNotificationsService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('findAll returns records wrapped in { data }', async () => {
    const rows = [{ id: 'id-1' }, { id: 'id-2' }];
    prisma.notification.findMany.mockResolvedValue(rows);

    const result = await service.findAll();

    expect(result).toEqual({ data: rows });
  });

  it('findOne returns { data: null } when record does not exist', async () => {
    prisma.notification.findFirst.mockResolvedValue(null);

    const result = await service.findOne('missing-id');

    expect(result).toEqual({ data: null });
  });

  it('findOne returns record wrapped in { data } when it exists', async () => {
    const row = { id: 'id-1' };
    prisma.notification.findFirst.mockResolvedValue(row);

    const result = await service.findOne('id-1');

    expect(result).toEqual({ data: row });
  });

  it('scopes queries by appScope', async () => {
    prisma.notification.findMany.mockResolvedValue([]);
    prisma.notification.findFirst.mockResolvedValue(null);

    await service.findAll();
    await service.findOne('id-1');

    expect(prisma.notification.findMany).toHaveBeenCalledWith(
      expect.objectContaining({ where: appScope }),
    );
    expect(prisma.notification.findFirst).toHaveBeenCalledWith(
      expect.objectContaining({ where: expect.objectContaining({ id: 'id-1', ...appScope }) }),
    );
  });
});
