import { z } from 'zod';

import { Fragment } from '@libs/graphql';

export const AGENCY_FRAGMENT = new Fragment('Agency', {
  id: z.string(),
  name: z.string(),
  code: z.string(),
  localityId: z.string(),
  locality: {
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
              password: z.string(),
              isActive: z.boolean(),
            },
            phoneNumber: z.string(),
            firstName: z.string(),
            lastName: z.string(),
            disponibility: z.boolean(),
            workingHoursStart: z.string(),
            workingHoursEnd: z.string(),
            workingDays: [z.string()],
            employements: [
              {
                id: z.string(),
                startDate: z.string(),
                endDate: z.string(),
                courierId: z.string(),
                companyId: z.string(),
                company: {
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
                },
              },
            ],
            vehicles: [
              {
                id: z.string(),
                name: z.string(),
                image: z.string(),
                brandId: z.string(),
                brand: {
                  id: z.string(),
                  name: z.string(),
                  models: [{ id: z.string(), name: z.string() }],
                },
                modelId: z.string(),
                model: {
                  id: z.string(),
                  name: z.string(),
                  brands: [{ id: z.string(), name: z.string() }],
                },
                capacity: z.number(),
                registrationNumber: z.string(),
                courierId: z.string(),
              },
            ],
          },
        ],
      },
    },
  },
  companyId: z.string(),
  company: {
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
  },
});
