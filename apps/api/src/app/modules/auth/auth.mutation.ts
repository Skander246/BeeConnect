import bcrypt from 'bcryptjs';
import { GraphQLBoolean, GraphQLString } from 'graphql';
import { z } from 'zod';

import { ROLE } from '@libs/auth';
import prisma from '@libs/db/prisma';
import { AuthType } from '@modules/auth/auth.type';
import { isTokenValid } from '@modules/token/token.service';
import { generateTokenResponse } from '@modules/user/user.service';
import { TOKEN_TYPE } from '@prisma/client';
import { GraphQLRequest, GraphQLUpdateRequest } from '@request';
import { UserInputError } from '@utils/errors';
import { UserType } from '@modules/user/user.type';
import { registerService } from './auth.service';

export default {
  login: new GraphQLRequest({
    type: AuthType,
    args: {
      username: z.string(),
      password: z.string().min(6).max(128),
    },
    authorizationRoles: [],
    resolve: async (args) => {
      const user = await prisma.user.findFirst({
        where: { OR: [{ username: args.username }, { email: args.username }] },
      });

      if (!user || !(await bcrypt.compare(args.password, user.password))) {
        throw new UserInputError('LOGIN.INCORRECT');
      }

      if (user && !user?.isActive) {
        throw new UserInputError('LOGIN.BLOCKED');
      }

      const token = await generateTokenResponse(user?.id);
      return { token, user };
    },
  }),
  register: new GraphQLUpdateRequest({
    model: 'user',
    args: {
      password: z.string().min(5),
      username: z.string().min(3),
      token: z.string(),
    },
    type: UserType,
    authorizationRoles: [],
    pre: async ({ password, username, id, token }) => {
      const tokenValidation = await isTokenValid({
        token,
        user: Number(id),
        type: TOKEN_TYPE.INITIALIZE,
        deleteToken: false,
      });

      if (!tokenValidation) {
        throw new Error('InvalidToken');
      }
      return { password, username, isActive: true };
    },
  }),
  registerCompany: new GraphQLRequest({
    resolve: async ({ email, password, username, ...companyData }) => {
      const user = await registerService({
        email,
        password,
        role: ROLE.COMPANY,
        username,
        Company: { create: companyData },
      });

      const token = await generateTokenResponse(user.id);

      return { user, token };
    },
    args: {
      password: z.string().min(6).max(30),
      email: z.string().email(),
      username: z.string().min(5),
      phoneNumber: z.string().max(8).min(8),
      name: z.string(),
      commercialName: z.string().optional(),
    },
    type: AuthType,
    authorizationRoles: [],
  }),
  registerCourier: new GraphQLRequest({
    resolve: async ({ email, password, username, ...courierData }) => {
      const user = await registerService({
        email,
        password,
        role: ROLE.COURIER,
        username,
        Courier: { create: courierData },
      });

      const token = await generateTokenResponse(user.id);

      return { user, token };
    },
    args: {
      password: z.string().min(6).max(30),
      email: z.string().email(),
      username: z.string().min(5),
      phoneNumber: z.string().max(8).min(8),
      firstName: z.string(),
      lastName: z.string(),
      workingHoursStart: z.string().optional(),
      workingHoursEnd: z.string().optional(),
      workingDays: z.array(z.string()).optional(),
      disponibility: z.boolean().optional(),
    },
    type: AuthType,
    authorizationRoles: [],
  }),
  logout: new GraphQLRequest({
    type: GraphQLString,
    args: { refreshToken: z.string() },
    authorizationRoles: [ROLE.ALL],
    resolve: async (args, req) => {
      const { user } = req;
      await isTokenValid({
        token: args.refreshToken,
        type: TOKEN_TYPE.REFRESH,
        user: user.id,
      });
      return 'done';
    },
  }),
};
