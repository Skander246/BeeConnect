import {
  GraphQLID,
  GraphQLList,
  GraphQLObjectType,
  GraphQLString,
} from 'graphql';

import { CityType } from '@modules/city/city.type';
import { Locality } from '@prisma/client';
import { AgencyType } from '@modules/agency/agency.type';

export const LocalityType: GraphQLObjectType<Locality> = new GraphQLObjectType({
  name: 'Locality',
  fields: {
    id: { type: GraphQLID },
    name: { type: GraphQLString },
    cityId: { type: GraphQLID },
    code: { type: GraphQLString },
    city: { type: CityType },
  },
});
