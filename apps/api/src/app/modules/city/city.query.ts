import { ROLE } from '@libs/auth';
import { Prisma } from '@prisma/client';
import { GraphQLGetRequest, GraphQLListRequest } from '@request';
import { objectIdArg } from '@utils/reg';

import { CityType } from './city.type';

export default {
  cities: new GraphQLListRequest({
    model: 'city',
    type: CityType,
    args: {
      governorateId: objectIdArg.optional(),
    },
    pre: async ({ governorateId, ...args }) => {
      if (governorateId) {
        return { ...args, governorateId: Number(governorateId) };
      }

      return { ...args };
    },
    authorizationRoles: [ROLE.ALL],
  }),
  city: new GraphQLGetRequest({
    model: 'city',
    type: CityType,
    pre: async (args) => {
      return { ...args, id: Number(args.id) };
    },
    authorizationRoles: [ROLE.ALL],
  }),
};
