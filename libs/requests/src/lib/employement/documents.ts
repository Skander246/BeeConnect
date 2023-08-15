import { z } from 'zod';

import { Document } from '@libs/graphql';

import { EMPLOYMENT_FRAGMENT } from './types';

export const EMPLOYMENTS_QUERY = new Document({
  operationName: 'employments',
  schema: {
    count: z.number(),
    offset: z.number(),
    data: [EMPLOYMENT_FRAGMENT],
    limit: z.number(),
  },
  operationType: 'query',
  variables: {
    offset: { type: z.number().optional() },
    limit: { type: z.number().optional() },
    sort: { type: z.string().optional() },
    order: { type: z.string().optional() },
    startDate: { type: z.string().optional() },
    endDate: { type: z.string().optional() },
  },
});

export const EMPLOYMENT_QUERY = new Document({
  operationName: 'employment',
  schema: EMPLOYMENT_FRAGMENT,
  operationType: 'query',
  variables: {
    id: { type: z.string(), name: 'ID' },
  },
});

export const CREATE_EMPLOYMENT_MUTATION = new Document({
  operationName: 'createEmployment',
  schema: EMPLOYMENT_FRAGMENT,
  operationType: 'mutation',
  variables: {
    companyId: { type: z.string(), name: 'ID' },
    courierId: { type: z.string(), name: 'ID' },
    startDate: { type: z.string() },
    endDate: { type: z.string() },
  },
});

export const UPDATE_EMPLOYMENT_MUTATION = new Document({
  operationName: 'updateEmployment',
  schema: EMPLOYMENT_FRAGMENT,
  operationType: 'mutation',
  variables: {
    id: { type: z.string(), name: 'ID' },
    startDate: { type: z.string().optional() },
    endDate: { type: z.string().optional() },
  },
});
