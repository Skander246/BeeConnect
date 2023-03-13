import { readdirSync } from 'fs';
import fs from 'fs/promises';
import { upperFirst } from 'lodash';
import path from 'path';

import prisma from './prisma';
import { PrismaModels } from './types';

const isAllowed = (file: string, isDev: boolean) => {
  if (!isDev && file.indexOf('.dev') !== -1) return false;
  if (isDev && file.indexOf('.prod') !== -1) return false;
  return true;
};

export default async function (
  module: PrismaModels,
  isDev: boolean,
  clg = true,
) {
  const cache = {} as Record<string, any[]>;

  const DATA_DIR = path.join(__dirname, '../data');

  const fixturesList = readdirSync(DATA_DIR);

  async function getFixtures(file: string): Promise<any[]> {
    const stat = await fs.stat(file);

    if (stat.isDirectory()) {
      const children = await fs.readdir(file);

      const content = await Promise.all(
        children.map((child) => getFixtures(path.join(file, child))),
      );
      return content.flat();
    }

    if (isAllowed(file, isDev)) {
      // eslint-disable-next-line
      const content = require(file);

      return content.default || content;
    }

    return [];
  }

  async function generateDocs(
    documents: unknown[],
    model: PrismaModels,
    clg = true,
  ) {
    if (clg) {
      console.log(
        `Generating for model: ${model} - ${documents.length} entries`,
      );
    }
    try {
      await (prisma[model] as any).createMany({ data: documents });
      const name = upperFirst(model);
      await prisma.$queryRawUnsafe(
        `SELECT setval(pg_get_serial_sequence('"${name}"', 'id'), coalesce(max(id)+1, 1), false) FROM "${name}";`,
      );
    } catch (e: any) {
      console.log('Error in fixtures : ', e.message);
    }
  }

  const files = fixturesList.filter(
    (file) => file === module || file.startsWith(`${module}.`),
  );

  if (!cache[module]) {
    const data = await Promise.all(
      files.map((file) => getFixtures(path.join(DATA_DIR, file))),
    );

    cache[module] = data.flat();
  }

  const fixtures = cache[module];

  if (prisma[module] && fixtures.length) {
    await generateDocs(fixtures, module, clg);
  }
}
