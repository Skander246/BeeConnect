import { z } from 'zod';

import { Document } from '@libs/graphql';

import { GOVERNORATE_FRAGMENT } from './types';

export const GOVERNORATES_QUERY = new Document({
  operationName: 'governorates',
  schema: {
    count: z.number(),
    offset: z.number(),
    data: [GOVERNORATE_FRAGMENT],
    limit: z.number(),
  },
  operationType: 'query',
  variables: {
    offset: { type: z.number().optional() },
    limit: { type: z.number().optional() },
    sort: { type: z.string().optional() },
    order: { type: z.string().optional() },
    search: { type: z.string().optional() },
  },
});

export const GOVERNORATE_QUERY = new Document({
  operationName: 'governorate',
  schema: GOVERNORATE_FRAGMENT,
  operationType: 'query',
  variables: {
    id: { type: z.string(), name: 'ID' },
  },
});

export const CREATE_GOVERNORATE_MUTATION = new Document({
  operationName: 'createGovernorate',
  schema: GOVERNORATE_FRAGMENT,
  operationType: 'mutation',
  variables: {
    name: { type: z.string() },
  },
});

export const UPDATE_GOVERNORATE_MUTATION = new Document({
  operationName: 'updateGovernorate',
  schema: GOVERNORATE_FRAGMENT,
  operationType: 'mutation',
  variables: {
    id: { type: z.string(), name: 'ID' },
    name: { type: z.string() },
  },
});

export const DELETE_GOVERNORATE_MUTATION = new Document({
  operationName: 'deleteGovernorate',
  schema: z.string(),
  operationType: 'mutation',
  variables: {
    id: { type: z.string().optional(), name: 'ID' },
    ids: { type: z.array(z.string()).optional(), name: 'ID' },
  },
});
