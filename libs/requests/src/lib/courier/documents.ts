import { z } from 'zod';

import { Document } from '@libs/graphql';

import { COURIER_FRAGMENT } from './types';

export const COURIERS_QUERY = new Document({
  operationName: 'couriers',
  schema: {
    count: z.number(),
    offset: z.number(),
    data: [COURIER_FRAGMENT],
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

export const COURIER_QUERY = new Document({
  operationName: 'courier',
  schema: COURIER_FRAGMENT,
  operationType: 'query',
  variables: {
    id: { type: z.string(), name: 'ID' },
  },
});

export const UPDATE_COURIER_MUTATION = new Document({
  operationName: 'updateCourier',
  schema: COURIER_FRAGMENT,
  operationType: 'mutation',
  variables: {
    id: { type: z.string(), name: 'ID' },
    phoneNumber: { type: z.string().optional() },
    firstName: { type: z.string().optional() },
    lastName: { type: z.string().optional() },
  },
});
