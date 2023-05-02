import { z } from 'zod';

import { Document } from '@libs/graphql';

import { AUTH_FRAGMENT } from './types';

export const IS_VALID_TOKEN_QUERY = new Document({
  operationName: 'isValidToken',
  schema: z.boolean(),
  operationType: 'query',
  variables: {
    user: { type: z.string(), name: 'ID' },
    tokenType: { type: z.string() },
    token: { type: z.string() },
  },
});

export const LOGIN_MUTATION = new Document({
  operationName: 'login',
  schema: AUTH_FRAGMENT,
  operationType: 'mutation',
  variables: {
    username: { type: z.string() },
    password: { type: z.string() },
  },
});

export const LOGOUT_MUTATION = new Document({
  operationName: 'logout',
  schema: z.string(),
  operationType: 'mutation',
  variables: {
    refreshToken: { type: z.string() },
  },
});
