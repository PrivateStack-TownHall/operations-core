import { Prisma } from '@prisma/client';
import { lastValueFrom, of } from 'rxjs';

import {
  ResponseInterceptor,
  normalizeDecimals,
} from './response.interceptor';

describe('ResponseInterceptor', () => {
  const interceptor = new ResponseInterceptor();

  it('recursively converts Prisma.Decimal instances to numbers while preserving Dates', () => {
    const now = new Date('2026-09-01T00:00:00.000Z');
    const input = {
      totalAmount: new Prisma.Decimal('90000.50'),
      createdAt: now,
      items: [
        {
          price: new Prisma.Decimal('45000.25'),
          name: 'Sample',
        },
      ],
    };

    const result = normalizeDecimals(input);

    expect(result.totalAmount).toBe(90000.5);
    expect(typeof result.totalAmount).toBe('number');
    expect(result.items[0].price).toBe(45000.25);
    expect(result.createdAt).toBe(now);
  });

  it('wraps responses with success: true and normalizes nested decimals', async () => {
    const result = await lastValueFrom(
      interceptor.intercept(
        {} as any,
        {
          handle: () =>
            of({
              data: [
                {
                  id: 1,
                  salary: new Prisma.Decimal('12000000'),
                },
              ],
            }),
        } as any,
      ),
    );

    expect(result).toEqual({
      success: true,
      data: [{ id: 1, salary: 12000000 }],
    });
  });

  it('wraps raw arrays under data with success: true', async () => {
    const result = await lastValueFrom(
      interceptor.intercept(
        {} as any,
        {
          handle: () => of([{ price: new Prisma.Decimal('25000') }]),
        } as any,
      ),
    );

    expect(result).toEqual({
      success: true,
      data: [{ price: 25000 }],
    });
  });
});
