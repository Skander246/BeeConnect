import { z } from 'zod';

import { ROLE } from '@libs/auth';
import prisma from '@libs/db/prisma';
import { GraphQLCreateRequest, GraphQLRequest } from '@request';

import { UserType } from './user.type';
import { objectIdArg } from '@utils/reg';

export default {
  createUser: new GraphQLCreateRequest({
    model: 'user',
    type: UserType,
    args: { email: z.string().email(), username: z.string() },
    pre: (args) => ({
      password: 'Test123&',
      role: ROLE.USER,
      isActive: true,
      ...args,
    }),
    authorizationRoles: [],
  }),
  updateUser: new GraphQLRequest({
    type: UserType,
    args: {
      email: z.string().email().optional(),
      username: z.string().optional(),
    },
    authorizationRoles: [ROLE.ALL],
    resolve: (data, { user }) => {
      return prisma.user.update({ where: { id: user.id }, data });
    },
  }),
  deactivateUser: new GraphQLRequest({
    type: UserType,
    args: {
      userId: objectIdArg,
    },
    authorizationRoles: [ROLE.ADMIN],
    resolve: (args, userId) => {
      return prisma.user.update({
        where: { id: args.userId },
        data: { isActive: false },
      });
    },
  }),
  activateUser: new GraphQLRequest({
    type: UserType,
    args: {
      userId: objectIdArg,
    },
    authorizationRoles: [ROLE.ADMIN],
    resolve: (args, userId) => {
      return prisma.user.update({
        where: { id: args.userId },
        data: { isActive: true },
      });
    },
  }),
};
