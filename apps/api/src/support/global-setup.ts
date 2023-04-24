import { execSync } from 'child_process';
import path from 'path';

const delay = (n: number) => new Promise((resolve) => setTimeout(resolve, n));

export default async function (config: { maxWorkers: number }) {
  if (!(globalThis as any).___called___) {
    try {
      const dockerPath = path.join(__dirname, '../../docker-compose.yml');
      execSync(`docker compose -f ${dockerPath} stop`);
      execSync(`docker compose -f ${dockerPath} up -d`);

      await delay(2000);

      for (let i = 0; i < config.maxWorkers; i += 1) {
        const dbUrl = new URL(`test${i + 1}`, process.env.DATABASE_URL).href;
        execSync(
          `DATABASE_URL=${dbUrl} prisma migrate dev --schema ${path.join(
            __dirname,
            '../../prisma/schema.prisma',
          )}`,
          {
            stdio: 'inherit',
          },
        );
      }
    } catch {
      //
    }
  }
  (globalThis as any).___called___ = true;
}
