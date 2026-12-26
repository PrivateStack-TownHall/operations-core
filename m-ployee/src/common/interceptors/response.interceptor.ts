import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

function isDecimalLike(value: unknown): value is { toNumber(): number } {
  if (Prisma.Decimal.isDecimal(value)) {
    return true;
  }

  return (
    typeof value === 'object' &&
    value !== null &&
    value.constructor?.name === 'Decimal' &&
    typeof (value as { toNumber?: unknown }).toNumber === 'function'
  );
}

export function normalizeDecimals<T>(value: T): T {
  if (value === null || value === undefined || typeof value !== 'object') {
    return value;
  }

  if (value instanceof Date || Buffer.isBuffer(value)) {
    return value;
  }

  if (isDecimalLike(value)) {
    return value.toNumber() as unknown as T;
  }

  if (Array.isArray(value)) {
    return value.map((item) => normalizeDecimals(item)) as unknown as T;
  }

  const normalized: Record<string, unknown> = {};
  for (const [key, val] of Object.entries(value as Record<string, unknown>)) {
    normalized[key] = normalizeDecimals(val);
  }
  return normalized as T;
}

@Injectable()
export class ResponseInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(
      map((rawResponse) => {
        const response = normalizeDecimals(rawResponse);

        // A handler returning a raw array (instead of { data: [...] }) would
        // silently turn into { success: true, 0: ..., 1: ... } if we spread
        // it directly, since {...array} keys arrays by numeric index. Wrap
        // it under `data` instead so the shape always stays JSON-array-safe.
        if (Array.isArray(response)) {
          return {
            success: true,
            data: response,
          };
        }

        if (
          response &&
          typeof response === 'object' &&
          'success' in response &&
          (response as { success?: unknown }).success !== undefined
        ) {
          return response;
        }

        return {
          success: true,
          ...(response as Record<string, unknown>),
        };
      }),
    );
  }
}
