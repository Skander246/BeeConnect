import {
  GraphQLID,
  GraphQLInt,
  GraphQLList,
  GraphQLObjectType,
  GraphQLString,
} from 'graphql';
import { resolveUrl } from '@utils/url';
import { serverUrl } from '@config/vars';

import { BrandType } from '@modules/brand/brand.type';
import { ModelType } from '@modules/model/model.type';
import { CourierType } from '@modules/courier/courier.type';
import { Vehicle } from '@prisma/client';

export const VehicleType: GraphQLObjectType<Vehicle> = new GraphQLObjectType({
  name: 'vehicle',
  fields: () => ({
    id: { type: GraphQLID },
    name: { type: GraphQLString },
    image: {
      type: GraphQLString,
      resolve: (type) => resolveUrl(serverUrl, 'public/' + type.image),
    },
    brandId: { type: GraphQLID },
    brand: { type: BrandType },
    modelId: { type: GraphQLID },
    model: { type: ModelType },
    capacity: { type: GraphQLInt },
    registrationNumber: { type: GraphQLString },
    courierId: { type: GraphQLID },
    courier: { type: CourierType },
  }),
});
