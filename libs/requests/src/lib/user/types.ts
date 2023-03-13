import { z } from 'zod';

import { Fragment, FragmentType } from '@libs/graphql';

export const USER_FRAGMENT = new Fragment('User', {
  username: z.string(),
  id: z.string(),
  email: z.string(),
  role: z.enum(['ADMIN', 'USER']),
  isActive: z.boolean(),
});

export type User = FragmentType<typeof USER_FRAGMENT>;
