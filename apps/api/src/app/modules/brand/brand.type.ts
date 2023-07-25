import {
  GraphQLID,
  GraphQLList,
  GraphQLObjectType,
  GraphQLString,
} from 'graphql';

import { Brand, Model } from '@prisma/client';
import { ModelType } from '@modules/model/model.type';

export const BrandType = new GraphQLObjectType({
  name: 'brand',
  fields: () => ({
    id: { type: GraphQLID },
    name: { type: GraphQLString },
    models: { type: new GraphQLList(ModelType) },
  }),
});
