import {
  GraphQLBoolean,
  GraphQLFloat,
  GraphQLID,
  GraphQLInt,
  GraphQLObjectType,
  GraphQLString,
} from 'graphql/type';

import { Rating } from '@prisma/client';
import { CourierType } from '@modules/courier/courier.type';
import { CompanyType } from '@modules/company/company.type';

export const RatingType: GraphQLObjectType<Rating> = new GraphQLObjectType({
  name: 'rating',
  fields: () => ({
    id: { type: GraphQLID },
    courierId: { type: GraphQLID },
    courier: { type: CourierType },
    companyId: { type: GraphQLID },
    company: { type: CompanyType },
    value: { type: GraphQLInt },
    comment: { type: GraphQLString },
    createdAt: { type: GraphQLString },
    updatedAt: { type: GraphQLString },
  }),
});
