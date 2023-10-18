import { z } from 'zod';

import { Document } from '@libs/graphql';

import { USER_FRAGMENT } from './types';

export const USERS_QUERY = new Document({
  operationName: 'users',
  schema: {
    count: z.number(),
    offset: z.number(),
    data: [USER_FRAGMENT],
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

export const USER_QUERY = new Document({
  operationName: 'user',
  schema: USER_FRAGMENT,
  operationType: 'query',
  variables: {
    id: { type: z.string(), name: 'ID' },
  },
});

export const CREATE_USER_MUTATION = new Document({
  operationName: 'createUser',
  schema: USER_FRAGMENT,
  operationType: 'mutation',
  variables: {
    email: { type: z.string() },
    username: { type: z.string() },
  },
});

export const UPDATE_USER_MUTATION = new Document({
  operationName: 'updateUser',
  schema: USER_FRAGMENT,
  operationType: 'mutation',
  variables: {
    email: { type: z.string().optional() },
    username: { type: z.string().optional() },
  },
});

export const DEACTIVATE_USER_MUTATION = new Document({
  operationName: 'deactivateUser',
  schema: USER_FRAGMENT,
  operationType: 'mutation',
  variables: {
    userId: { type: z.string(), name: 'ID' },
  },
});

export const ACTIVATE_USER_MUTATION = new Document({
  operationName: 'activateUser',
  schema: USER_FRAGMENT,
  operationType: 'mutation',
  variables: {
    userId: { type: z.string(), name: 'ID' },
  },
});
