import { ROLE } from '@libs/auth';
import { Prisma } from '@prisma/client';
import { GraphQLGetRequest, GraphQLListRequest } from '@request';
import { objectIdArg } from '@utils/reg';

import { LocalityType } from './locality.type';

export default {
  localities: new GraphQLListRequest({
    model: 'locality',
    type: LocalityType,
    args: {
      cityId: objectIdArg.optional(),
    },
    pre: async ({ cityId, ...args }) => {
      const query: Prisma.LocalityWhereInput = {};

      if (cityId) {
        query.cityId = Number(cityId);
      }

      return { ...args, ...query };
    },
    authorizationRoles: [ROLE.ALL],
  }),
  locality: new GraphQLGetRequest({
    model: 'locality',
    type: LocalityType,
    authorizationRoles: [ROLE.ALL],
  }),
};
