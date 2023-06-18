import { z } from 'zod';

import { Document } from '@libs/graphql';

import { ZONE_FRAGMENT } from './types';

export const ZONES_QUERY = new Document({
  operationName: 'zones',
  schema: {
    count: z.number(),
    offset: z.number(),
    data: [ZONE_FRAGMENT],
    limit: z.number(),
  },
  operationType: 'query',
  variables: {
    offset: { type: z.number().optional() },
    limit: { type: z.number().optional() },
    sort: { type: z.string().optional() },
    order: { type: z.string().optional() },
  },
});

export const ZONE_QUERY = new Document({
  operationName: 'zone',
  schema: ZONE_FRAGMENT,
  operationType: 'query',
  variables: {
    id: { type: z.string(), name: 'ID' },
  },
});

export const CREATE_ZONE_MUTATION = new Document({
  operationName: 'createZone',
  schema: ZONE_FRAGMENT,
  operationType: 'mutation',
  variables: {
    name: { type: z.string() },
    governorates: { type: z.array(z.string()), name: 'ID' },
  },
});

export const UPDATE_ZONE_MUTATION = new Document({
  operationName: 'updateZone',
  schema: ZONE_FRAGMENT,
  operationType: 'mutation',
  variables: {
    id: { type: z.string(), name: 'ID' },
    name: { type: z.string() },
  },
});

export const DELETE_ZONE_MUTATION = new Document({
  operationName: 'deleteZone',
  schema: z.string(),
  operationType: 'mutation',
  variables: {
    id: { type: z.string().optional(), name: 'ID' },
    ids: { type: z.array(z.string()).optional(), name: 'ID' },
  },
});
