import { lowerFirst, uniq } from 'lodash';

import { Prisma } from '@prisma/client';

import generateDocs from './generateDocs';
import prisma from './prisma';
import { PrismaModels } from './types';

export function getOrderedModules(...models: PrismaModels[]) {
  const modulesList = Object.fromEntries(
    Prisma.dmmf.datamodel.models.map((model) => [
      lowerFirst(model.name),
      uniq(
        model.fields
          .filter(
            (field) =>
              field.kind === 'object' && field.relationFromFields?.length,
          )
          .map((f) => lowerFirst(f.type)),
      ),
    ]),
  );

  function getDependencies(model: string) {
    const models = modulesList[model];
    const result = [] as string[];

    models.forEach((model) => {
      const dependencies = getDependencies(model);

      dependencies.forEach((dep) => {
        if (!result.some((d) => d === dep)) {
          result.push(dep);
        }
      });
    });

    return [...result, model];
  }

  const requiredModules = models.length ? models : Object.keys(modulesList);

  const data = [] as string[];

  requiredModules.forEach((key) => {
    data.push(...getDependencies(key));
  });

  return uniq(data);
}

export async function clear(...data: PrismaModels[]) {
  const modules = getOrderedModules(...data);

  for (let i = modules.length - 1; i > -1; i -= 1) {
    try {
      await (prisma as any)[modules[i]].deleteMany();
    } catch (e: any) {
      console.log({ message: e.message, model: modules[i], modules, data });
    }
  }
}

export default async function (options: {
  isDev?: boolean;
  clg?: boolean;
  modules?: PrismaModels[];
}) {
  const isDev = options.isDev ?? true;
  const modulesOption = options.modules ?? [];

  const modules = getOrderedModules(...modulesOption) as PrismaModels[];

  await clear(...modulesOption);

  for (let i = 0; i < modules.length; i += 1) {
    await generateDocs(modules[i], isDev, options.clg);
  }
}
