import { z } from 'zod';

import { Document } from '@libs/graphql';

import { REPORT_FRAGMENT } from './types';

export const REPORTS_QUERY = new Document({
  operationName: 'reports',
  schema: {
    count: z.number(),
    offset: z.number(),
    data: [REPORT_FRAGMENT],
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

export const ALLREPORTS_QUERY = new Document({
  operationName: 'allreports',
  schema: {
    count: z.number(),
    offset: z.number(),
    data: [REPORT_FRAGMENT],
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

export const REPORT_QUERY = new Document({
  operationName: 'report',
  schema: REPORT_FRAGMENT,
  operationType: 'query',
  variables: {
    id: { type: z.string(), name: 'ID' },
  },
});

export const CREATE_REPORT_MUTATION = new Document({
  operationName: 'createReport',
  schema: REPORT_FRAGMENT,
  operationType: 'mutation',
  variables: {
    reportTypeId: { type: z.string(), name: 'ID' },
    companyId: { type: z.string().optional(), name: 'ID' },
    courierId: { type: z.string().optional(), name: 'ID' },
    content: { type: z.string() },
  },
});

export const DELETE_REPORT_MUTATION = new Document({
  operationName: 'deleteReport',
  schema: z.string(),
  operationType: 'mutation',
  variables: {
    id: { type: z.string().optional(), name: 'ID' },
    ids: { type: z.array(z.string()).optional(), name: 'ID' },
  },
});
