import { PrismaClient, Prisma } from '@prisma/client';

export type PrismaModels = Exclude<
  {
    [K in keyof PrismaClient]-?: K extends `$${string}` ? never : K;
  }[keyof PrismaClient],
  symbol
>;

export type PrismaModel<T extends PrismaModels> = PrismaClient[T];

export type Document<T extends PrismaModels> = NonNullable<
  Awaited<ReturnType<PrismaModel<T>['findFirst']>>
>;

export type FindQuery<T extends PrismaModels> =
  PrismaModel<T>['findFirst'] extends (
    args?: Prisma.SelectSubset<infer R, any>,
  ) => any
    ? R extends { where?: infer W }
      ? W
      : any
    : any;

export type UpdateQuery<T extends PrismaModels> =
  PrismaModel<T>['update'] extends (
    args: Prisma.SelectSubset<infer R, any>,
  ) => any
    ? R extends { data: infer U }
      ? U
      : any
    : any;
