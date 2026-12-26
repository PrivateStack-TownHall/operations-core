import { Test, TestingModule } from '@nestjs/testing';

import { PublicPostLikesService } from './public-post-likes.service';
import { PrismaService } from '../../../prisma/prisma.service';

describe('PublicPostLikesService', () => {
  let service: PublicPostLikesService;
  let prisma: { postLike: { findMany: jest.Mock } };

  beforeEach(async () => {
    prisma = { postLike: { findMany: jest.fn() } };

    const module: TestingModule = await Test.createTestingModule({
      providers: [PublicPostLikesService, { provide: PrismaService, useValue: prisma }],
    }).compile();

    service = module.get<PublicPostLikesService>(PublicPostLikesService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('findAll returns records wrapped in { data }', async () => {
    const rows = [{ id: 'id-1' }, { id: 'id-2' }];
    prisma.postLike.findMany.mockResolvedValue(rows);

    const result = await service.findAll();

    expect(result).toEqual({ data: rows });
  });
});
