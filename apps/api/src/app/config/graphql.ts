import { GraphQLObjectType, GraphQLSchema } from 'graphql';

import authMutations from '@modules/auth/auth.mutation';
import authQueries from '@modules/auth/auth.query';
import tokenMutations from '@modules/token/token.mutation';
import userMutations from '@modules/user/user.mutation';
import userQueries from '@modules/user/user.query';

function addModule(object: { [k: string]: any }, moduleName: string) {
  Object.entries(object).forEach(([_key, api]) => {
    api.module = moduleName;
  });

  return object;
}

export default () => {
  return new GraphQLSchema({
    query: new GraphQLObjectType({
      name: 'Query',
      fields: {
        ...addModule(authQueries, 'AUTH'),
        ...addModule(userQueries, 'USER'),
      },
    }),
    mutation: new GraphQLObjectType({
      name: 'Mutation',
      fields: {
        ...addModule(authMutations, 'AUTH'),
        ...addModule(tokenMutations, 'TOKEN'),
        ...addModule(userMutations, 'USER'),
      },
    }),
  });
};
