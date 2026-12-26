import { Test, TestingModule } from '@nestjs/testing';

import { PublicAuthorsService } from './public-authors.service';
import { PrismaService } from '../../../prisma/prisma.service';

describe('PublicAuthorsService', () => {
  let service: PublicAuthorsService;
  let prisma: { author: { findMany: jest.Mock; findUnique: jest.Mock } };

  beforeEach(async () => {
    prisma = { author: { findMany: jest.fn(), findUnique: jest.fn() } };

    const module: TestingModule = await Test.createTestingModule({
      providers: [PublicAuthorsService, { provide: PrismaService, useValue: prisma }],
    }).compile();

    service = module.get<PublicAuthorsService>(PublicAuthorsService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('findAll returns records wrapped in { data }', async () => {
    const rows = [{ id: 'id-1' }, { id: 'id-2' }];
    prisma.author.findMany.mockResolvedValue(rows);

    const result = await service.findAll();

    expect(result).toEqual({ data: rows });
  });

  it('findOne returns { data: null } when record does not exist', async () => {
    prisma.author.findUnique.mockResolvedValue(null);

    const result = await service.findOne('missing-id');

    expect(result).toEqual({ data: null });
  });

  it('findOne returns record wrapped in { data } when it exists', async () => {
    const row = { id: 'id-1' };
    prisma.author.findUnique.mockResolvedValue(row);

    const result = await service.findOne('id-1');

    expect(result).toEqual({ data: row });
  });
});
