import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient({
  log:
    process.env.NODE_ENV === 'development'
      ? ['query', 'info', 'warn', 'error']
      : [],
  datasources: process.env.JEST_WORKER_ID
    ? {
        db: {
          url: new URL(
            `test${process.env.JEST_WORKER_ID}`,
            process.env.DATABASE_URL as string,
          ).href,
        },
      }
    : undefined,
});

export default prisma;
