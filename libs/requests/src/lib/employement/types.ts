import { z } from 'zod';

import { Fragment } from '@libs/graphql';

export const EMPLOYEMENT_FRAGMENT = new Fragment('employement', {
  id: z.string(),
  startDate: z.string(),
  endDate: z.string(),
  courier: {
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
    governorates: [{ id: z.string(), name: z.string() }],
  },
  company: {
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
    name: z.string(),
    commercialName: z.string(),
  },
});
