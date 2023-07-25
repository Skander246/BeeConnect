import { CompanyType } from '@modules/company/company.type';
import { LocalityType } from '@modules/locality/locality.type';
import {
  GraphQLID,
  GraphQLList,
  GraphQLObjectType,
  GraphQLString,
} from 'graphql';

export const AgencyType = new GraphQLObjectType({
  name: 'Agency',
  fields: {
    id: { type: GraphQLID },
    name: { type: GraphQLString },
    code: { type: GraphQLString },
    localityId: { type: GraphQLID },
    locality: { type: LocalityType },
    companyId: { type: GraphQLID },
    company: { type: CompanyType },
  },
});
