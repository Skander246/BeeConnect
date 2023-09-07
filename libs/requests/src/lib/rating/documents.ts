import { z } from 'zod';

import { Document } from '@libs/graphql';

import { RATING_FRAGMENT } from './types';

export const RATINGS_QUERY = new Document({
  operationName: 'ratings',
  schema: {
    count: z.number(),
    offset: z.number(),
    data: [RATING_FRAGMENT],
    limit: z.number(),
  },
  operationType: 'query',
  variables: {
    offset: { type: z.number().optional() },
    limit: { type: z.number().optional() },
    sort: { type: z.string().optional() },
    order: { type: z.string().optional() },
    courierId: { type: z.string(), name: 'ID' },
  },
});

export const RATING_QUERY = new Document({
  operationName: 'rating',
  schema: RATING_FRAGMENT,
  operationType: 'query',
  variables: {
    id: { type: z.string(), name: 'ID' },
  },
});

export const CREATE_RATING_MUTATION = new Document({
  operationName: 'createRating',
  schema: RATING_FRAGMENT,
  operationType: 'mutation',
  variables: {
    companyId: { type: z.string(), name: 'ID' },
    courierId: { type: z.string(), name: 'ID' },
    value: { type: z.number() },
    comment: { type: z.string().optional() },
  },
});

export const UPDATE_RATING_MUTATION = new Document({
  operationName: 'updateRating',
  schema: RATING_FRAGMENT,
  operationType: 'mutation',
  variables: {
    id: { type: z.string(), name: 'ID' },
    value: { type: z.number(), name: 'Float' },
  },
});
