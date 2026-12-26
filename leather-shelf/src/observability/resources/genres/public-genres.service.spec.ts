import { Test, TestingModule } from '@nestjs/testing';

import { PublicGenresService } from './public-genres.service';
import { PrismaService } from '../../../prisma/prisma.service';

describe('PublicGenresService', () => {
  let service: PublicGenresService;
  let prisma: { genre: { findMany: jest.Mock; findUnique: jest.Mock } };

  beforeEach(async () => {
    prisma = { genre: { findMany: jest.fn(), findUnique: jest.fn() } };

    const module: TestingModule = await Test.createTestingModule({
      providers: [PublicGenresService, { provide: PrismaService, useValue: prisma }],
    }).compile();

    service = module.get<PublicGenresService>(PublicGenresService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('findAll returns records wrapped in { data }', async () => {
    const rows = [{ id: 'id-1' }, { id: 'id-2' }];
    prisma.genre.findMany.mockResolvedValue(rows);

    const result = await service.findAll();

    expect(result).toEqual({ data: rows });
  });

  it('findOne returns { data: null } when record does not exist', async () => {
    prisma.genre.findUnique.mockResolvedValue(null);

    const result = await service.findOne('missing-id');

    expect(result).toEqual({ data: null });
  });

  it('findOne returns record wrapped in { data } when it exists', async () => {
    const row = { id: 'id-1' };
    prisma.genre.findUnique.mockResolvedValue(row);

    const result = await service.findOne('id-1');

    expect(result).toEqual({ data: row });
  });
});
