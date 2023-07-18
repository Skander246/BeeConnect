import { GraphQLID, GraphQLObjectType, GraphQLString } from 'graphql';

import { Model } from '@prisma/client';

export const ModelType = new GraphQLObjectType<Model>({
  name: 'model',
  fields: {
    id: { type: GraphQLID },
    name: { type: GraphQLString },
  },
});
