import { lowerFirst, uniq, upperFirst } from 'lodash';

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

export async function clearWithoutCheck(...data: string[]) {
  await prisma.$queryRawUnsafe(
    `TRUNCATE TABLE ${data
      .reverse()
      .map((m) => `"public"."${upperFirst(m)}"`)
      .join(', ')} CASCADE;`,
  );
}

export async function clear(...data: PrismaModels[]) {
  const modules = getOrderedModules(...data);
  await clearWithoutCheck(...modules);
}

export default async function (
  options: {
    clg?: boolean;
    modules?: PrismaModels[];
  } = {},
) {
  const modulesOption = options.modules ?? [];

  const modules = getOrderedModules(...modulesOption) as PrismaModels[];

  await clear(...modules);

  for (let i = 0; i < modules.length; i += 1) {
    await generateDocs(modules[i], options.clg);
  }
}
