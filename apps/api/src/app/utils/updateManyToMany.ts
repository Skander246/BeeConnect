import prisma from '@libs/db/prisma';
import {
  FindQuery,
  PrismaModel,
  PrismaModels,
  UpdateQuery,
} from '@libs/db/types';

type IntFields<R extends PrismaModels> = keyof Omit<
  {
    [K in keyof FindQuery<R> as FindQuery<R>[K] extends FindQuery<R>['id']
      ? K
      : never]: FindQuery<R>[K];
  },
  'id'
>;

export default async function updateManyToMany<
  M extends PrismaModels,
  R extends PrismaModels,
>(params: {
  id: number;
  relationIds: number[];
  model: M;
  relationModel: R;
  relationKey: keyof UpdateQuery<M>;
  localField: IntFields<R>;
  foreignField: IntFields<R>;
  updateArgs?: UpdateQuery<M>;
}): Promise<
  [
    Awaited<ReturnType<PrismaModel<R>['deleteMany']>>,
    Awaited<ReturnType<PrismaModel<M>['update']>>,
  ]
> {
  const {
    id,
    relationIds,
    model: modelName,
    relationModel: relationModelName,
    localField,
    foreignField,
    relationKey,
    updateArgs = {},
  } = params;

  const relationModel: any = prisma[relationModelName];
  const model: any = prisma[modelName];

  const currentRelations: any[] = await relationModel.findMany({
    where: { [localField]: id },
    select: { [foreignField]: true },
  });

  const currentIds: number[] = currentRelations.map((r) => r[foreignField]);

  const idsToDelete = currentIds
    .filter((f) => !relationIds.some((r) => r === f))
    .map((f) => f);

  const idsToAdd = relationIds.filter((r) => !currentIds.some((f) => r === f));

  return prisma.$transaction([
    relationModel.deleteMany({
      where: { [foreignField]: { in: idsToDelete }, [localField]: id },
    }),
    model.update({
      where: { id },
      data: {
        ...updateArgs,
        [relationKey]: {
          createMany: {
            data: idsToAdd.map((id) => ({ [foreignField]: id })),
          },
        },
      },
    }),
  ]);
}
