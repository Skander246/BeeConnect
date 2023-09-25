import { ROLE } from '@libs/auth';
import { GraphQLGetRequest, GraphQLListRequest } from '../../request';
import { EmployementType } from './employement.type';
import { Prisma } from '@prisma/client';
import { z } from 'zod';

export default {
  employments: new GraphQLListRequest({
    model: 'employment',
    args: {
      startDate: z.string().optional(),
      endDate: z.string().optional(),
      approved: z.boolean().optional(),
    },
    pre: async ({ startDate, endDate, approved, ...args }, req) => {
      const query: Prisma.EmploymentWhereInput = {
        company: { userId: req.user.id },
        approved: { equals: true },
      };

      if (startDate) {
        query.startDate = { gte: new Date(startDate) };
      }
      if (approved) {
        query.approved = { equals: approved };
      }
      if (endDate) {
        query.endDate = { lte: new Date(endDate) };
      }

      return { ...args, ...query };
    },
    type: EmployementType,
    authorizationRoles: [ROLE.ALL],
  }),
  employmentsForCourier: new GraphQLListRequest({
    model: 'employment',
    args: {
      startDate: z.string().optional(),
      endDate: z.string().optional(),
      approved: z.boolean().optional(),
    },
    pre: async ({ startDate, endDate, approved, ...args }, req) => {
      const query: Prisma.EmploymentWhereInput = {
        courier: { userId: req.user.id },
        approved: { equals: true },
      };

      if (startDate) {
        query.startDate = { gte: new Date(startDate) };
      }
      if (approved) {
        query.approved = { equals: approved };
      }
      if (endDate) {
        query.endDate = { lte: new Date(endDate) };
      }

      return { ...args, ...query };
    },
    type: EmployementType,
    authorizationRoles: [ROLE.ALL],
  }),
  pendingEmployments: new GraphQLListRequest({
    model: 'employment',
    args: {
      startDate: z.string().optional(),
      endDate: z.string().optional(),
      approved: z.boolean().optional(),
    },
    pre: async ({ startDate, endDate, approved, ...args }, req) => {
      const query: Prisma.EmploymentWhereInput = {
        courier: { userId: req.user.id },
        status: 'PENDING',
      };

      if (startDate) {
        query.startDate = { gte: new Date(startDate) };
      }
      if (approved) {
        query.approved = { equals: approved };
      }
      if (endDate) {
        query.endDate = { lte: new Date(endDate) };
      }

      return { ...args, ...query };
    },
    type: EmployementType,
    authorizationRoles: [ROLE.ALL],
  }),
  onGoingEmployments: new GraphQLListRequest({
    model: 'employment',
    args: {
      startDate: z.string().optional(),
      endDate: z.string().optional(),
      approved: z.boolean().optional(),
    },
    pre: async ({ startDate, endDate, approved, ...args }, req) => {
      const query: Prisma.EmploymentWhereInput = {
        courier: { userId: req.user.id },
        status: 'ONGOING',
      };

      if (startDate) {
        query.startDate = { gte: new Date(startDate) };
      }
      if (approved) {
        query.approved = { equals: approved };
      }
      if (endDate) {
        query.endDate = { lte: new Date(endDate) };
      }

      return { ...args, ...query };
    },
    type: EmployementType,
    authorizationRoles: [ROLE.ALL],
  }),
  employment: new GraphQLGetRequest({
    model: 'employment',
    type: EmployementType,
    authorizationRoles: [ROLE.ALL],
  }),
};
