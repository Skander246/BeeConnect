import { z } from 'zod';

import { Document } from '@libs/graphql';

import { AGENCY_FRAGMENT } from './types';

export const AGENCIES_QUERY = new Document({
  operationName: 'agencies',
  schema: {
    count: z.number(),
    offset: z.number(),
    data: [AGENCY_FRAGMENT],
    limit: z.number(),
  },
  operationType: 'query',
  variables: {
    offset: { type: z.number().optional() },
    limit: { type: z.number().optional() },
    sort: { type: z.string().optional() },
    order: { type: z.string().optional() },
    search: { type: z.string().optional() },
    startDate: { type: z.string().optional() },
    endDate: { type: z.string().optional() },
  },
});

export const AGENCY_QUERY = new Document({
  operationName: 'agency',
  schema: AGENCY_FRAGMENT,
  operationType: 'query',
  variables: {
    id: { type: z.string(), name: 'ID' },
  },
});

export const CREATE_AGENCY_MUTATION = new Document({
  operationName: 'createAgency',
  schema: AGENCY_FRAGMENT,
  operationType: 'mutation',
  variables: {
    name: { type: z.string() },
    code: { type: z.string() },
    companyId: { type: z.string(), name: 'ID' },
    localityId: { type: z.string(), name: 'ID' },
  },
});

export const UPDATE_AGENCY_MUTATION = new Document({
  operationName: 'updateAgency',
  schema: AGENCY_FRAGMENT,
  operationType: 'mutation',
  variables: {
    id: { type: z.string(), name: 'ID' },
    name: { type: z.string() },
    code: { type: z.string() },
    companyId: { type: z.string(), name: 'ID' },
    localityId: { type: z.string(), name: 'ID' },
  },
});

export const DELETE_AGENCY_MUTATION = new Document({
  operationName: 'deleteAgency',
  schema: z.string(),
  operationType: 'mutation',
  variables: {
    id: { type: z.string().optional(), name: 'ID' },
    ids: { type: z.array(z.string()).optional(), name: 'ID' },
  },
});
