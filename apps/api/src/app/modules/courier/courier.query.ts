import { ROLE } from '@libs/auth';

import { GraphQLGetRequest } from '../../request/GraphQLGetRequest';
import { GraphQLListRequest } from '../../request/GraphQLListRequest';
import { CourierType } from './courier.type';
import { GraphQLRequest } from '../../request/GraphQLRequest';
import prisma from '@libs/db/prisma';
import { objectIdArg } from '@utils/reg';
import { Prisma } from '@prisma/client';
import { z } from 'zod';

export default {
  couriers: new GraphQLListRequest({
    model: 'courier',
    type: CourierType,
    args: {
      status: z.boolean().optional(),
    },
    pre: async ({ status, ...args }) => {
      const query: Prisma.CourierWhereInput = {};
      if (status) {
        query.disponibility = true;
      }
      return {
        ...args,
        ...query,
      };
    },
    authorizationRoles: [ROLE.ALL],
  }),
  courier: new GraphQLGetRequest({
    model: 'courier',
    type: CourierType,
    authorizationRoles: [ROLE.ALL],
  }),
  courierByUserId: new GraphQLRequest({
    model: 'courier',
    type: CourierType,
    args: {
      userId: objectIdArg,
    },
    authorizationRoles: [ROLE.ALL],
    resolve: async (args) => {
      const { userId } = args;

      const courier = await prisma.courier.findUnique({
        where: { userId: Number(userId) },
      });

      return courier;
    },
  }),
};
