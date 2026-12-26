import {
  DEFAULT_LOCAL_DATABASE_URL,
  isUsableDatabaseUrl,
  resolveDatabaseUrl,
} from './resolve-database-url';

describe('resolveDatabaseUrl', () => {
  const originalEnv = { ...process.env };

  beforeEach(() => {
    process.env = { ...originalEnv };
    delete process.env.DATABASE_URL;
    delete process.env.LOCAL_DATABASE_URL;
  });

  afterAll(() => {
    process.env = originalEnv;
  });

  it('rejects empty or placeholder URLs', () => {
    expect(isUsableDatabaseUrl(undefined)).toBe(false);
    expect(isUsableDatabaseUrl('')).toBe(false);
    expect(
      isUsableDatabaseUrl(
        'postgresql://<user>:<password>@<endpoint>.neon.tech/operations_core?sslmode=require',
      ),
    ).toBe(false);
    expect(
      isUsableDatabaseUrl('postgresql://postgres:admin@localhost:1000/operations_core'),
    ).toBe(true);
  });

  it('uses primary DATABASE_URL when Neon is reachable', async () => {
    const neonUrl = 'postgresql://user:pass@ep-demo.neon.tech/operations_core?sslmode=require';
    process.env.DATABASE_URL = neonUrl;

    const result = await resolveDatabaseUrl(async () => true);

    expect(result).toEqual({ url: neonUrl, source: 'primary' });
    expect(process.env.DATABASE_URL).toBe(neonUrl);
  });

  it('falls back to localhost:1000 when Neon is unreachable', async () => {
    process.env.DATABASE_URL =
      'postgresql://user:pass@ep-offline.neon.tech/operations_core?sslmode=require';

    const result = await resolveDatabaseUrl(async () => false);

    expect(result).toEqual({ url: DEFAULT_LOCAL_DATABASE_URL, source: 'local' });
    expect(process.env.DATABASE_URL).toBe(DEFAULT_LOCAL_DATABASE_URL);
  });

  it('falls back to LOCAL_DATABASE_URL when primary DATABASE_URL is a placeholder', async () => {
    process.env.DATABASE_URL =
      'postgresql://<user>:<password>@<endpoint>.neon.tech/operations_core?sslmode=require';
    process.env.LOCAL_DATABASE_URL =
      'postgresql://postgres:admin@localhost:1000/operations_core';

    const probe = jest.fn();
    const result = await resolveDatabaseUrl(probe);

    expect(probe).not.toHaveBeenCalled();
    expect(result).toEqual({
      url: 'postgresql://postgres:admin@localhost:1000/operations_core',
      source: 'local',
    });
  });
});
