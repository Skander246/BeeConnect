import {
  GraphQLID,
  GraphQLList,
  GraphQLObjectType,
  GraphQLString,
} from 'graphql';
import { GovernorateType } from '@modules/governorate/governorate.type';

export const ZoneType: any = new GraphQLObjectType({
  name: 'zone',
  fields: () => ({
    id: { type: GraphQLID },
    name: { type: GraphQLString },
    governorates: { type: new GraphQLList(GovernorateType) },
  }),
});
