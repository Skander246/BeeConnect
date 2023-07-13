import { z } from 'zod';

import { Fragment } from '@libs/graphql';

export const LOCALITY_FRAGMENT = new Fragment('Locality', {
  id: z.string(),
  name: z.string(),
  cityId: z.string(),
  code: z.string(),
  city: {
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
  },
});
