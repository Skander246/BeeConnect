import { z } from 'zod';

import { Document } from '@libs/graphql';

import { MODEL_FRAGMENT } from './types';

export const MODELS_QUERY = new Document({
  operationName: 'models',
  schema: {
    count: z.number(),
    offset: z.number(),
    data: [MODEL_FRAGMENT],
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

export const MODEL_QUERY = new Document({
  operationName: 'model',
  schema: MODEL_FRAGMENT,
  operationType: 'query',
  variables: {
    id: { type: z.string(), name: 'ID' },
  },
});

export const CREATE_MODEL_MUTATION = new Document({
  operationName: 'createModel',
  schema: MODEL_FRAGMENT,
  operationType: 'mutation',
  variables: {
    name: { type: z.string() },
  },
});

export const UPDATE_MODEL_MUTATION = new Document({
  operationName: 'updateModel',
  schema: MODEL_FRAGMENT,
  operationType: 'mutation',
  variables: {
    id: { type: z.string(), name: 'ID' },
    name: { type: z.string() },
  },
});

export const DELETE_MODEL_MUTATION = new Document({
  operationName: 'deleteModel',
  schema: z.string(),
  operationType: 'mutation',
  variables: {
    id: { type: z.string().optional(), name: 'ID' },
    ids: { type: z.array(z.string()).optional(), name: 'ID' },
  },
});
