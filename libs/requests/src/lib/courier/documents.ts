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
    status: { type: z.boolean().optional() },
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

export const COURIER_EMPLOYEMENTS_QUERY = new Document({
  operationName: 'courierEmployements',
  schema: COURIER_FRAGMENT,
  operationType: 'query',
  variables: {
    courierId: { type: z.string(), name: 'ID' },
  },
});

export const COURIER_RATING_QUERY = new Document({
  operationName: 'courierRating',
  schema: COURIER_FRAGMENT,
  operationType: 'query',
  variables: {
    courierId: { type: z.string(), name: 'ID' },
  },
});

export const COURIER_BY_USER_ID_QUERY = new Document({
  operationName: 'courierByUserId',
  schema: COURIER_FRAGMENT,
  operationType: 'query',
  variables: {
    userId: { type: z.string(), name: 'ID' },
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
    adresse: { type: z.string().optional() },
    workingDays: { type: z.array(z.string()).optional() },
    user: {
      type: z.object({ email: z.string().optional() }).optional(),
      name: 'courierUserInput',
    },
    governorates: { type: z.array(z.string()).optional(), name: 'ID' },
  },
});
