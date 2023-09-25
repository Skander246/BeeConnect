import z, { object } from 'zod';

import { ROLE } from '@libs/auth';
import {
  GraphQLCreateRequest,
  GraphQLDeleteRequest,
  GraphQLUpdateRequest,
} from '@request';
import { objectIdArg } from '@utils/reg';

import { CityType } from './city.type';

export default {
  createCity: new GraphQLCreateRequest({
    model: 'city',
    type: CityType,
    args: {
      name: z.string().min(2),
      code: z.string().min(2),
      governorateId: objectIdArg,
    },
    pre: async ({ governorateId, ...args }) => {
      return { ...args, governorateId: Number(governorateId) };
    },
    authorizationRoles: [ROLE.ADMIN],
  }),
  updateCity: new GraphQLUpdateRequest({
    model: 'city',
    type: CityType,
    args: {
      id: objectIdArg,
      name: z.string().min(2).optional(),
      code: z.string().min(2).optional(),
      governorateId: objectIdArg.optional(),
    },
    pre: async ({ id, governorateId, ...args }) => {
      return { ...args, governorateId: Number(governorateId) };
    },
    authorizationRoles: [ROLE.ADMIN],
  }),
  deleteCity: new GraphQLDeleteRequest({
    model: 'city',
    authorizationRoles: [ROLE.ADMIN],
  }),
};
