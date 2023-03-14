import zod, { ZodNumber } from 'zod';

import { Fragment } from '@libs/graphql';

export type ListSchemaConfig<T extends Fragment<any>> = {
  offset: ZodNumber;
  limit: ZodNumber;
  count: ZodNumber;
  data: [T];
};

export const createListSchema = <T extends Fragment<any>>(
  type: T,
): ListSchemaConfig<T> => ({
  data: [type],
  offset: zod.number(),
  limit: zod.number(),
  count: zod.number(),
});

export const ListVariablesConfig = {
  offset: { type: zod.number().optional() },
  limit: { type: zod.number().optional() },
  sort: { type: zod.string().optional() },
  order: { type: zod.string().optional() },
};

export const DeleteVariables = {
  id: { type: zod.string().optional(), name: 'ID' },
  ids: {
    type: zod.array(zod.string()).optional(),
    name: 'ID',
  },
};

export const GetVariables = {
  id: { type: zod.string(), name: 'ID' },
};
