import { z } from 'zod';

import { Fragment } from '@libs/graphql';

export const USER_FRAGMENT = new Fragment('User', {
  username: z.string(),
  id: z.string(),
  email: z.string(),
  role: z.enum(['ADMIN', 'USER', 'COMPANY', 'COURIER']),
  password: z.string(),
  isActive: z.boolean(),
});
