import { LocalityType } from '@modules/locality/locality.type';
import {
  GraphQLID,
  GraphQLList,
  GraphQLObjectType,
  GraphQLString,
} from 'graphql';

export const AgenceType = new GraphQLObjectType({
  name: 'Agence',
  fields: {
    id: { type: GraphQLID },
    name: { type: GraphQLString },
    code: { type: GraphQLString },
    localityId: { type: GraphQLID },
    locality: { type: LocalityType },
    companyId: { type: GraphQLID },
  },
});
