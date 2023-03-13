import { GraphQLBoolean } from 'graphql';
import { z } from 'zod';

import { isTokenValid } from '@modules/token/token.service';
import { TOKEN_TYPE } from '@prisma/client';
import { GraphQLRequest } from '@request';
import { objectIdArg } from '@utils/reg';

export default {
  isValidToken: new GraphQLRequest({
    type: GraphQLBoolean,
    args: {
      user: objectIdArg,
      tokenType: z.enum([TOKEN_TYPE.INITIALIZE, TOKEN_TYPE.FORGET]),
      token: z.string(),
    },
    authorizationRoles: [],
    resolve: async ({ user, token, tokenType }) => {
      const tokenValidation = await isTokenValid({
        token,
        user: Number(user),
        type: tokenType,
        deleteToken: false,
      });
      if (!tokenValidation) {
        throw new Error('InvalidToken');
      }

      return true;
    },
  }),
};
