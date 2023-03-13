import zod from 'zod';

import prisma from '@libs/db/prisma';
import { AuthType } from '@modules/auth/auth.type';
import { generateTokenResponse } from '@modules/user/user.service';
import { TOKEN_TYPE } from '@prisma/client';
import { GraphQLRequest } from '@request';
import { UserInputError } from '@utils/errors';
import { objectIdArg } from '@utils/reg';

import { isTokenValid } from './token.service';
export default {
  refresh: new GraphQLRequest({
    type: AuthType,
    args: {
      refreshToken: zod.string(),
      user: objectIdArg,
    },

    authorizationRoles: [],
    resolve: async (args) => {
      await isTokenValid({
        token: args.refreshToken,
        type: TOKEN_TYPE.REFRESH,
        user: Number(args.user),
      });

      const user = await prisma.user.findFirst({
        where: { id: Number(args.user) },
      });
      if (!user) throw new UserInputError('Invalid token', { refreshToken: 1 });

      const token = await generateTokenResponse(user.id);

      return { user, token };
    },
  }),
};
