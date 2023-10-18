import { ROLE } from '@libs/auth';
import { GraphQLGetRequest, GraphQLListRequest } from '../../request';
import { Prisma } from '@prisma/client';
import { z } from 'zod';
import { MissionType } from './mission.type';

export default {
  missions: new GraphQLListRequest({
    model: 'mission',
    args: {
      startDate: z.string().optional(),
      endDate: z.string().optional(),
    },
    pre: async ({ startDate, endDate, ...args }, req) => {
      const query: Prisma.MissionWhereInput = {
        company: { userId: req.user.id },
      };

      return { ...args, ...query };
    },
    type: MissionType,
    authorizationRoles: [ROLE.ALL],
  }),
  missionsForCourier: new GraphQLListRequest({
    model: 'mission',
    args: {
      startDate: z.string().optional(),
      endDate: z.string().optional(),
    },
    pre: async ({ startDate, endDate, ...args }, req) => {
      const query: Prisma.MissionWhereInput = {
        courier: { userId: req.user.id },
      };

      return { ...args, ...query };
    },
    type: MissionType,
    authorizationRoles: [ROLE.ALL],
  }),
  pendingMissions: new GraphQLListRequest({
    model: 'mission',
    args: {
      startDate: z.string().optional(),
      endDate: z.string().optional(),
    },
    pre: async ({ startDate, endDate, ...args }, req) => {
      const query: Prisma.MissionWhereInput = {
        courier: { userId: req.user.id },
        status: 'PENDING',
      };

      return { ...args, ...query };
    },
    type: MissionType,
    authorizationRoles: [ROLE.ALL],
  }),

  mission: new GraphQLGetRequest({
    model: 'mission',
    type: MissionType,
    authorizationRoles: [ROLE.ALL],
  }),
};
