import { z } from 'zod';

import { Document } from '@libs/graphql';

import { LOCALITY_FRAGMENT } from './types';

export const LOCALITIES_QUERY = new Document({
  operationName: 'localities',
  schema: {
    count: z.number(),
    offset: z.number(),
    data: [LOCALITY_FRAGMENT],
    limit: z.number(),
  },
  operationType: 'query',
  variables: {
    offset: { type: z.number().optional() },
    limit: { type: z.number().optional() },
    sort: { type: z.string().optional() },
    order: { type: z.string().optional() },
    search: { type: z.string().optional() },
    cityId: { type: z.string().optional(), name: 'ID' },
  },
});

export const LOCALITY_QUERY = new Document({
  operationName: 'locality',
  schema: LOCALITY_FRAGMENT,
  operationType: 'query',
  variables: {
    id: { type: z.string(), name: 'ID' },
  },
});

export const CREATE_LOCALITY_MUTATION = new Document({
  operationName: 'createLocality',
  schema: LOCALITY_FRAGMENT,
  operationType: 'mutation',
  variables: {
    name: { type: z.string() },
    code: { type: z.string() },
    cityId: { type: z.string(), name: 'ID' },
  },
});

export const UPDATE_LOCALITY_MUTATION = new Document({
  operationName: 'updateLocality',
  schema: LOCALITY_FRAGMENT,
  operationType: 'mutation',
  variables: {
    id: { type: z.string(), name: 'ID' },
    name: { type: z.string() },
    code: { type: z.string() },
    cityId: { type: z.string(), name: 'ID' },
  },
});

export const DELETE_LOCALITY_MUTATION = new Document({
  operationName: 'deleteLocality',
  schema: z.string(),
  operationType: 'mutation',
  variables: {
    id: { type: z.string().optional(), name: 'ID' },
    ids: { type: z.array(z.string()).optional(), name: 'ID' },
  },
});
