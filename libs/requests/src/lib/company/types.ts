import { z } from 'zod';

import { Fragment } from '@libs/graphql';

export const COMPANY_FRAGMENT = new Fragment('company', {
  id: z.string(),
  userId: z.string(),
  user: {
    username: z.string(),
    id: z.string(),
    email: z.string(),
    role: z.enum(['ADMIN', 'USER', 'COMPANY', 'COURIER']),
    password: z.string(),
    isActive: z.boolean(),
  },
  phoneNumber: z.string(),
  name: z.string(),
  commercialName: z.string(),
});
