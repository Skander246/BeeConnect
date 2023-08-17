import {
  GraphQLBoolean,
  GraphQLFloat,
  GraphQLID,
  GraphQLInt,
  GraphQLObjectType,
  GraphQLString,
} from 'graphql/type';

import { CompanyType } from '@modules/company/company.type';
import { CourierType } from '@modules/courier/courier.type';
import { Employment } from '@prisma/client';

export const EmployementType: GraphQLObjectType<Employment> =
  new GraphQLObjectType({
    name: 'employment',
    fields: () => ({
      id: { type: GraphQLID },
      startDate: { type: GraphQLFloat },
      endDate: { type: GraphQLFloat },
      approved: { type: GraphQLBoolean },

      courierId: { type: GraphQLID },
      courier: { type: CourierType },
      companyId: { type: GraphQLID },
      company: { type: CompanyType },
    }),
  });
