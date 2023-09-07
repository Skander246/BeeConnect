import { ROLE } from '@libs/auth';

import { GraphQLGetRequest } from '../../request/GraphQLGetRequest';
import { GraphQLListRequest } from '../../request/GraphQLListRequest';
import { CourierType } from './courier.type';
import { GraphQLRequest } from '../../request/GraphQLRequest';
import prisma from '@libs/db/prisma';
import { objectIdArg } from '@utils/reg';
import { Courier, Prisma } from '@prisma/client';
import { z } from 'zod';
import { getUserCourier } from './courier.service';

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
    authorizationRoles: [],
  }),
  courier: new GraphQLGetRequest({
    model: 'courier',
    type: CourierType,
    pre: async (args, req) => {
      return { ...args, id: Number(args.id) };
    },
    authorizationRoles: [ROLE.ALL],
  }),
  courierEmployements: new GraphQLRequest({
    model: 'courier',
    type: CourierType,
    args: {
      courierId: objectIdArg,
    },
    authorizationRoles: [ROLE.ALL],
    resolve: async (args) => {
      const { courierId } = args;

      const courier = await prisma.courier.findUnique({
        where: { id: Number(courierId) },
        include: {
          employments: true, // Include the associated employments
        },
      });

      return courier;
    },
  }),
  courierRating: new GraphQLRequest({
    model: 'courier',
    type: CourierType,
    args: {
      courierId: objectIdArg,
    },
    authorizationRoles: [ROLE.ALL],
    resolve: async (args) => {
      const { courierId } = args;

      const courier = await prisma.courier.findUnique({
        where: { id: Number(courierId) },
        include: {
          ratings: true, // Include the associated employments
        },
      });

      return courier;
    },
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
