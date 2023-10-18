import { z } from 'zod';

import { Document } from '@libs/graphql';

import { COMPANY_FRAGMENT } from './types';

export const COMPANIES_QUERY = new Document({
  operationName: 'companies',
  schema: {
    count: z.number(),
    offset: z.number(),
    data: [COMPANY_FRAGMENT],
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

export const COMPANY_QUERY = new Document({
  operationName: 'company',
  schema: COMPANY_FRAGMENT,
  operationType: 'query',
  variables: {
    id: { type: z.string(), name: 'ID' },
  },
});

export const COMPANY_BY_USER_ID_QUERY = new Document({
  operationName: 'companyByUserId',
  schema: COMPANY_FRAGMENT,
  operationType: 'query',
  variables: {
    userId: { type: z.string(), name: 'ID' },
  },
});

export const UPDATE_COMPANY_MUTATION = new Document({
  operationName: 'updateCompany',
  schema: COMPANY_FRAGMENT,
  operationType: 'mutation',
  variables: {
    id: { type: z.string(), name: 'ID' },
    phoneNumber: { type: z.string().optional() },
    name: { type: z.string().optional() },
    commercialName: { type: z.string().optional() },
    adresse: { type: z.string().optional() },
  },
});

export const DELETE_COMPANY_MUTATION = new Document({
  operationName: 'deleteCompany',
  schema: z.string(),
  operationType: 'mutation',
  variables: {
    id: { type: z.string().optional(), name: 'ID' },
    ids: { type: z.array(z.string()).optional(), name: 'ID' },
  },
});
