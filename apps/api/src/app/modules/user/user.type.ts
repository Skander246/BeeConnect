import {
  GraphQLID,
  GraphQLObjectType,
  GraphQLString,
  GraphQLBoolean,
  GraphQLEnumType,
} from 'graphql';

import { ROLE } from '@libs/auth';

export const GraphQlRoleEnum = new GraphQLEnumType({
  name: 'roleEnum',
  values: {
    [ROLE.ADMIN]: { value: ROLE.ADMIN },
    [ROLE.USER]: { value: ROLE.USER },
  },
});

export const UserType = new GraphQLObjectType({
  name: 'User',
  fields: () => ({
    username: { type: GraphQLString },
    id: { type: GraphQLID },
    email: { type: GraphQLString },
    role: { type: GraphQlRoleEnum },
    isActive: { type: GraphQLBoolean },
  }),
});
