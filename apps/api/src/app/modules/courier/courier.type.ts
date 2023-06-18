import {
  GraphQLBoolean,
  GraphQLID,
  GraphQLObjectType,
  GraphQLString,
} from 'graphql/type';

import { UserType } from '@modules/user/user.type';
import { Courier } from '@prisma/client';

export const CourierType: GraphQLObjectType<Courier> = new GraphQLObjectType({
  name: 'courier',
  fields: () => ({
    id: { type: GraphQLID },
    userId: { type: GraphQLID },
    user: { type: UserType },
    phoneNumber: { type: GraphQLString },
    firstName: { type: GraphQLString },
    lastName: { type: GraphQLString },
  }),
});
