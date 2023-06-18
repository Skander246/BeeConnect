import { GraphQLID, GraphQLObjectType, GraphQLString } from 'graphql';

import { GovernorateType } from '@modules/governorate/governorate.type';

export const CityType = new GraphQLObjectType({
  name: 'City',
  fields: {
    id: { type: GraphQLID },
    name: { type: GraphQLString },
    code: { type: GraphQLString },
    governorateId: { type: GraphQLID },
    governorate: { type: GovernorateType },
  },
});
