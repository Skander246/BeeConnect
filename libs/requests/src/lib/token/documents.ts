import { z } from 'zod';

import { Document } from '@libs/graphql';

import { AUTH_FRAGMENT } from '../auth/types';

export const REFRESH_MUTATION = new Document({
  operationName: 'refresh',
  schema: AUTH_FRAGMENT,
  operationType: 'mutation',
  variables: {
    refreshToken: { type: z.string() },
    user: { type: z.string(), name: 'ID' },
  },
});
