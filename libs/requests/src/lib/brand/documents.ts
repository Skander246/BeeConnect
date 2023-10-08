import { z } from 'zod';

import { Document } from '@libs/graphql';

import { BRAND_FRAGMENT } from './types';

export const BRANDS_QUERY = new Document({
  operationName: 'brands',
  schema: {
    count: z.number(),
    offset: z.number(),
    data: [BRAND_FRAGMENT],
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

export const BRAND_QUERY = new Document({
  operationName: 'brand',
  schema: BRAND_FRAGMENT,
  operationType: 'query',
  variables: {
    id: { type: z.string(), name: 'ID' },
  },
});

export const CREATE_BRAND_MUTATION = new Document({
  operationName: 'createBrand',
  schema: BRAND_FRAGMENT,
  operationType: 'mutation',
  variables: {
    name: { type: z.string() },
  },
});

export const UPDATE_BRAND_MUTATION = new Document({
  operationName: 'updateBrand',
  schema: BRAND_FRAGMENT,
  operationType: 'mutation',
  variables: {
    id: { type: z.string(), name: 'ID' },
    name: { type: z.string() },
  },
});

export const DELETE_BRAND_MUTATION = new Document({
  operationName: 'deleteBrand',
  schema: z.string(),
  operationType: 'mutation',
  variables: {
    id: { type: z.string().optional(), name: 'ID' },
    ids: { type: z.array(z.string()).optional(), name: 'ID' },
  },
});
