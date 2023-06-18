import {
  GraphQLBoolean,
  GraphQLID,
  GraphQLObjectType,
  GraphQLString,
} from 'graphql/type';

import { UserType } from '@modules/user/user.type';
import { Company } from '@prisma/client';

export const CompanyType: GraphQLObjectType<Company> = new GraphQLObjectType({
  name: 'company',
  fields: () => ({
    id: { type: GraphQLID },
    userId: { type: GraphQLID },
    user: { type: UserType },
    phoneNumber: { type: GraphQLString },
    name: { type: GraphQLString },
    commercialName: { type: GraphQLString },
  }),
});
