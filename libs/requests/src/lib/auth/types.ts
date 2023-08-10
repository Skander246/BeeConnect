import { z } from 'zod';

import { Fragment } from '@libs/graphql';

export const AUTH_FRAGMENT = new Fragment('Auth', {
  user: {
    username: z.string(),
    id: z.string(),
    email: z.string(),
    role: z.enum(['ADMIN', 'USER', 'COMPANY', 'COURIER']),
    password: z.string(),
    isActive: z.boolean(),
  },
  token: {
    tokenType: z.string(),
    accessToken: z.string(),
    refreshToken: z.string(),
    expiresIn: z.string(),
  },
});
