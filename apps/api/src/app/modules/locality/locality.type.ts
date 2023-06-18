import { GraphQLID, GraphQLObjectType, GraphQLString } from 'graphql';

import { CityType } from '@modules/city/city.type';
import { Locality } from '@prisma/client';

export const LocalityType = new GraphQLObjectType<Locality>({
  name: 'Locality',
  fields: {
    id: { type: GraphQLID },
    name: { type: GraphQLString },
    cityId: { type: GraphQLID },
    code: { type: GraphQLString },
    city: { type: CityType },
  },
});
