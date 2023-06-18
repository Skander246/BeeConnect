import { GraphQLID, GraphQLObjectType, GraphQLString } from 'graphql/type';

import { CompanyType } from '@modules/company/company.type';
import { CourierType } from '@modules/courier/courier.type';
import { Employment } from '@prisma/client';

export const EmployementType: GraphQLObjectType<Employment> =
  new GraphQLObjectType({
    name: 'employement',
    fields: () => ({
      id: { type: GraphQLID },
      startDate: { type: GraphQLString },
      endDate: { type: GraphQLString },
      courier: { type: CourierType },
      company: { type: CompanyType },
    }),
  });
