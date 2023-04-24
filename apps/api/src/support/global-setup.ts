import { execSync, exec } from 'child_process';
import path from 'path';

const delay = (n: number) => new Promise((resolve) => setTimeout(resolve, n));

const execAsync = (command: string) => {
  return new Promise<void>((resolve) => {
    exec(command, () => {
      resolve();
    });
  });
};

export default async function (config: { maxWorkers: number }) {
  if (!(globalThis as any).___called___) {
    try {
      const dockerPath = path.join(__dirname, '../../docker-compose.yml');
      execSync(`docker compose -f ${dockerPath} stop`);
      execSync(`docker compose -f ${dockerPath} up -d`);

      await delay(2000);
      const schemaPath = path.join(__dirname, '../../prisma/schema.prisma');
      console.log('Database push start');
      await Promise.all(
        [...Array(config.maxWorkers)].map((_r, i) => {
          const dbUrl = new URL(`test${i + 1}`, process.env.DATABASE_URL).href;
          return execAsync(
            `DATABASE_URL=${dbUrl} prisma db push --schema ${schemaPath} --accept-data-loss`,
          );
        }),
      );
      console.log('Database push done');
    } catch {
      //
    }
  }
  (globalThis as any).___called___ = true;
}
