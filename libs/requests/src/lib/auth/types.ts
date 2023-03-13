import { z } from 'zod';

import { Fragment, FragmentType } from '@libs/graphql';

export const AUTH_FRAGMENT = new Fragment('Auth', {
  user: {
    username: z.string(),
    id: z.string(),
    email: z.string(),
    role: z.enum(['ADMIN', 'USER']),
    isActive: z.boolean(),
  },
  token: {
    tokenType: z.string(),
    accessToken: z.string(),
    refreshToken: z.string(),
    expiresIn: z.string(),
  },
});

export type Auth = FragmentType<typeof AUTH_FRAGMENT>;
