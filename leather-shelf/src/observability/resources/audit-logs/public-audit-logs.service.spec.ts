import { Test, TestingModule } from '@nestjs/testing';

import { PublicAuditLogsService } from './public-audit-logs.service';
import { appScope } from '../../../common/scope/app-scope';
import { PrismaService } from '../../../prisma/prisma.service';

describe('PublicAuditLogsService', () => {
  let service: PublicAuditLogsService;
  let prisma: { auditLog: { findMany: jest.Mock; findFirst: jest.Mock } };

  beforeEach(async () => {
    prisma = { auditLog: { findMany: jest.fn(), findFirst: jest.fn() } };

    const module: TestingModule = await Test.createTestingModule({
      providers: [PublicAuditLogsService, { provide: PrismaService, useValue: prisma }],
    }).compile();

    service = module.get<PublicAuditLogsService>(PublicAuditLogsService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('findAll returns records wrapped in { data }', async () => {
    const rows = [{ id: 'id-1' }, { id: 'id-2' }];
    prisma.auditLog.findMany.mockResolvedValue(rows);

    const result = await service.findAll();

    expect(result).toEqual({ data: rows });
  });

  it('findOne returns { data: null } when record does not exist', async () => {
    prisma.auditLog.findFirst.mockResolvedValue(null);

    const result = await service.findOne('missing-id');

    expect(result).toEqual({ data: null });
  });

  it('findOne returns record wrapped in { data } when it exists', async () => {
    const row = { id: 'id-1' };
    prisma.auditLog.findFirst.mockResolvedValue(row);

    const result = await service.findOne('id-1');

    expect(result).toEqual({ data: row });
  });

  it('scopes queries by appScope', async () => {
    prisma.auditLog.findMany.mockResolvedValue([]);
    prisma.auditLog.findFirst.mockResolvedValue(null);

    await service.findAll();
    await service.findOne('id-1');

    expect(prisma.auditLog.findMany).toHaveBeenCalledWith(
      expect.objectContaining({ where: appScope }),
    );
    expect(prisma.auditLog.findFirst).toHaveBeenCalledWith(
      expect.objectContaining({ where: expect.objectContaining({ id: 'id-1', ...appScope }) }),
    );
  });
});
