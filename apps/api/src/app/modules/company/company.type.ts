import {
  GraphQLBoolean,
  GraphQLID,
  GraphQLList,
  GraphQLObjectType,
  GraphQLString,
} from 'graphql/type';

import { UserType } from '@modules/user/user.type';
import { Company } from '@prisma/client';
import { EmployementType } from '@modules/employement/employement.type';

export const CompanyType: GraphQLObjectType<Company> = new GraphQLObjectType({
  name: 'company',
  fields: () => ({
    id: { type: GraphQLID },
    userId: { type: GraphQLID },
    user: { type: UserType },
    phoneNumber: { type: GraphQLString },
    name: { type: GraphQLString },
    adresse: { type: GraphQLString },

    commercialName: { type: GraphQLString },
    employments: { type: new GraphQLList(EmployementType) },
  }),
});
