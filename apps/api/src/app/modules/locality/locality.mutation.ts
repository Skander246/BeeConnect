import zod from 'zod';

import { ROLE } from '@libs/auth';
import {
  GraphQLCreateRequest,
  GraphQLDeleteRequest,
  GraphQLUpdateRequest,
} from '@request';
import { objectIdArg } from '@utils/reg';

import { LocalityType } from './locality.type';

export default {
  createLocality: new GraphQLCreateRequest({
    model: 'locality',
    type: LocalityType,
    args: {
      name: zod.string().min(2),
      code: zod.string().min(2),
      cityId: objectIdArg,
    },
    pre: async ({ cityId, ...args }) => {
      return { ...args, cityId: Number(cityId) };
    },
    authorizationRoles: [ROLE.ADMIN],
  }),
  updateLocality: new GraphQLUpdateRequest({
    model: 'locality',
    type: LocalityType,
    args: {
      id: objectIdArg,
      name: zod.string().min(2),
      code: zod.string().min(2),
      cityId: objectIdArg,
    },
    pre: async ({ id, cityId, ...args }) => {
      return { ...args, id: Number(id), cityId: Number(cityId) };
    },
    authorizationRoles: [ROLE.ADMIN],
  }),
  deleteLocality: new GraphQLDeleteRequest({
    model: 'locality',
    authorizationRoles: [ROLE.ADMIN],
  }),
};
