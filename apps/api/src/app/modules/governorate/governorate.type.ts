import { CourierType } from '@modules/courier/courier.type';
import {
  GraphQLID,
  GraphQLList,
  GraphQLObjectType,
  GraphQLString,
} from 'graphql';

export const GovernorateType: any = new GraphQLObjectType({
  name: 'Governorate',
  fields: () => ({
    id: { type: GraphQLID },
    name: { type: GraphQLString },
    couriers: { type: new GraphQLList(CourierType) },
  }),
});
