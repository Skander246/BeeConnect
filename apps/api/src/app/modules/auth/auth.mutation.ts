import bcrypt from 'bcryptjs';
import { GraphQLString } from 'graphql';
import { z } from 'zod';

import { ROLE } from '@libs/auth';
import prisma from '@libs/db/prisma';
import { AuthType } from '@modules/auth/auth.type';
import { isTokenValid } from '@modules/token/token.service';
import { generateTokenResponse } from '@modules/user/user.service';
import { TOKEN_TYPE } from '@prisma/client';
import { GraphQLRequest } from '@request';
import { UserInputError } from '@utils/errors';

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
