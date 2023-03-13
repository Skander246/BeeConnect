import { isDev } from '@config/vars';
import fixtures from '@libs/db/fixtures';
import prisma from '@libs/db/prisma';

async function generate() {
  await prisma.$connect();

  await fixtures({ isDev });

  await prisma.$disconnect();

  process.exit(0);
}

generate();
