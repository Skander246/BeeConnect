import {
  GraphQLID,
  GraphQLList,
  GraphQLObjectType,
  GraphQLString,
} from 'graphql';

import { BrandType } from '@modules/brand/brand.type';

export const ModelType: any = new GraphQLObjectType({
  name: 'model',
  fields: () => ({
    id: { type: GraphQLID },
    name: { type: GraphQLString },
    brands: { type: new GraphQLList(BrandType) },
  }),
});
