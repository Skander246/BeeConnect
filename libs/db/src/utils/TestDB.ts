import fixtures, { clear, getOrderedModules } from './fixtures';
import generateDocs from './generateDocs';
import prisma from './prisma';
import { PrismaModels } from './types';

export default class TestDB {
  public connect = async (): Promise<void> => {
    await prisma.$connect();
  };

  // replace existing data with fixtures data
  public initialize = async (...modules: PrismaModels[]) => {
    await fixtures({ isDev: true, clg: false, modules });
  };

  public reset = async (...m: PrismaModels[]) => {
    const modules = getOrderedModules(...m).filter((a) =>
      m.some((b) => a === b),
    ) as PrismaModels[];

    for (let i = modules.length - 1; i > -1; i -= 1) {
      await (prisma as any)[modules[i]].deleteMany();
    }

    for (let i = 0; i < modules.length; i += 1) {
      await generateDocs(modules[i], true, false);
    }
  };

  public close = async (): Promise<void> => {
    await clear();
    await prisma.$disconnect();
  };

  public clear = async (...models: PrismaModels[]): Promise<void> => {
    await clear(...models);
  };
}
