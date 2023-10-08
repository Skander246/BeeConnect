import { z } from 'zod';

import { Document } from '@libs/graphql';

import { CITY_FRAGMENT } from './types';

export const CITIES_QUERY = new Document({
  operationName: 'cities',
  schema: {
    count: z.number(),
    offset: z.number(),
    data: [CITY_FRAGMENT],
    limit: z.number(),
  },
  operationType: 'query',
  variables: {
    offset: { type: z.number().optional() },
    limit: { type: z.number().optional() },
    sort: { type: z.string().optional() },
    order: { type: z.string().optional() },
    search: { type: z.string().optional() },
    governorateId: { type: z.string().optional(), name: 'ID' },
  },
});

export const CITY_QUERY = new Document({
  operationName: 'city',
  schema: CITY_FRAGMENT,
  operationType: 'query',
  variables: {
    id: { type: z.string(), name: 'ID' },
  },
});

export const CREATE_CITY_MUTATION = new Document({
  operationName: 'createCity',
  schema: CITY_FRAGMENT,
  operationType: 'mutation',
  variables: {
    name: { type: z.string() },
    code: { type: z.string() },
    governorateId: { type: z.string(), name: 'ID' },
  },
});

export const UPDATE_CITY_MUTATION = new Document({
  operationName: 'updateCity',
  schema: CITY_FRAGMENT,
  operationType: 'mutation',
  variables: {
    id: { type: z.string(), name: 'ID' },
    name: { type: z.string().optional() },
    code: { type: z.string().optional() },
    governorateId: { type: z.string().optional(), name: 'ID' },
  },
});

export const DELETE_CITY_MUTATION = new Document({
  operationName: 'deleteCity',
  schema: z.string(),
  operationType: 'mutation',
  variables: {
    id: { type: z.string().optional(), name: 'ID' },
    ids: { type: z.array(z.string()).optional(), name: 'ID' },
  },
});
