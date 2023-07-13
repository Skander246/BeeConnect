import { z } from 'zod';

import { Fragment } from '@libs/graphql';

export const CITY_FRAGMENT = new Fragment('City', {
  id: z.string(),
  name: z.string(),
  code: z.string(),
  governorateId: z.string(),
  governorate: {
    id: z.string(),
    name: z.string(),
    couriers: [
      {
        id: z.string(),
        userId: z.string(),
        user: {
          username: z.string(),
          id: z.string(),
          email: z.string(),
          role: z.enum(['ADMIN', 'USER', 'COMPANY', 'COURIER']),
          isActive: z.boolean(),
        },
        phoneNumber: z.string(),
        firstName: z.string(),
        lastName: z.string(),
        disponibility: z.boolean(),
      },
    ],
  },
});
