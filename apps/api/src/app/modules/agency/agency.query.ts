import { ROLE } from '@libs/auth';
import { Prisma } from '@prisma/client';
import { GraphQLGetRequest, GraphQLListRequest } from '@request';
import { objectIdArg } from '@utils/reg';
import { z } from 'zod';

import { AgencyType } from './agency.type';

export default {
  agencies: new GraphQLListRequest({
    model: 'agency',
    type: AgencyType,
    args: {
      startDate: z.string().optional(),
      endDate: z.string().optional(),
    },
    pre: async ({ startDate, endDate, ...args }, req) => {
      const query: Prisma.AgencyWhereInput = {
        company: { userId: req.user.id },
      };

      if (startDate) {
        query.createdAt = { gte: startDate };
      }
      if (endDate) {
        query.createdAt = { lte: endDate };
      }
      return { ...args, ...query };
    },
    authorizationRoles: [ROLE.ALL],
  }),
  agency: new GraphQLGetRequest({
    model: 'agency',
    type: AgencyType,
    authorizationRoles: [ROLE.ALL],
  }),
};
