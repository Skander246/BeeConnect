import { execSync } from 'child_process';

import { PrismaClient } from '@prisma/client';

export default async function (config: { maxWorkers: number }) {
  if (!(globalThis as any).___called___) {
    try {
      for (let i = 0; i < config.maxWorkers; i += 1) {
        const dbUrl = new URL(`test${i + 1}`, process.env.DATABASE_URL).href;
        execSync(
          `DATABASE_URL=${
            new URL(`test${i + 1}`, process.env.DATABASE_URL).href
          } prisma db push --schema ./apps/api/prisma/schema.prisma`,
          {
            stdio: 'inherit',
          },
        );
        const prisma = new PrismaClient({
          datasources: { db: { url: dbUrl } },
        });
        await prisma.$disconnect()
      }
    } catch {
      //
    }
  }
  (globalThis as any).___called___ = true;
}
