import { z } from 'zod';

import { Document } from '@libs/graphql';

import { REPORT_CATEGORY_FRAGMENT } from './types';

export const REPORT_CATEGORIES_QUERY = new Document({
  operationName: 'reportCategories',
  schema: {
    count: z.number(),
    offset: z.number(),
    data: [REPORT_CATEGORY_FRAGMENT],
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

export const REPORT_CATEGORY_QUERY = new Document({
  operationName: 'reportCategory',
  schema: REPORT_CATEGORY_FRAGMENT,
  operationType: 'query',
  variables: {
    id: { type: z.string(), name: 'ID' },
  },
});

export const CREATE_CATEGORY_REPORT_MUTATION = new Document({
  operationName: 'createCategoryReport',
  schema: REPORT_CATEGORY_FRAGMENT,
  operationType: 'mutation',
  variables: {
    title: { type: z.string() },
  },
});
