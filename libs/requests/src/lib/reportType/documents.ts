import { z } from 'zod';

import { Document } from '@libs/graphql';

import { REPORT_TYPE_FRAGMENT } from './types';

export const REPORT_TYPES_QUERY = new Document({
  operationName: 'reportTypes',
  schema: {
    count: z.number(),
    offset: z.number(),
    data: [REPORT_TYPE_FRAGMENT],
    limit: z.number(),
  },
  operationType: 'query',
  variables: {
    offset: { type: z.number().optional() },
    limit: { type: z.number().optional() },
    sort: { type: z.string().optional() },
    order: { type: z.string().optional() },
    categoryId: { type: z.string().optional(), name: 'ID' },
  },
});

export const REPORT_TYPE_QUERY = new Document({
  operationName: 'reportType',
  schema: REPORT_TYPE_FRAGMENT,
  operationType: 'query',
  variables: {
    id: { type: z.string(), name: 'ID' },
  },
});

export const CREATE_REPORT_TYPE_MUTATION = new Document({
  operationName: 'createReportType',
  schema: REPORT_TYPE_FRAGMENT,
  operationType: 'mutation',
  variables: {
    title: { type: z.string() },
    categoryId: { type: z.string(), name: 'ID' },
  },
});
