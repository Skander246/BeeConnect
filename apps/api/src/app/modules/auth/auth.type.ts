import { GraphQLObjectType } from 'graphql';

import { TokenType } from '@modules/token/token.type';
import { UserType } from '@modules/user/user.type';

export const AuthType = new GraphQLObjectType({
  name: 'Auth',
  fields: {
    user: { type: UserType },
    token: { type: TokenType },
  },
});
