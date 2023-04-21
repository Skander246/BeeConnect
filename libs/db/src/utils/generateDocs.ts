import { upperFirst } from 'lodash';

import data from '../data';
import prisma from './prisma';
import { PrismaModels } from './types';

async function generateDocs(
  documents: unknown[],
  model: PrismaModels,
  clg = true,
) {
  if (clg) {
    console.log(`Generating for model: ${model} - ${documents.length} entries`);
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

export default async function (module: PrismaModels, clg = true) {
  const fixtures = data[module];

  if (prisma[module] && fixtures.length) {
    await generateDocs(fixtures, module, clg);
  }
}
