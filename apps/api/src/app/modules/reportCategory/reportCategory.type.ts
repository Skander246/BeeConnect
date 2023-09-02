import { CourierType } from '@modules/courier/courier.type';
import {
  GraphQLID,
  GraphQLList,
  GraphQLObjectType,
  GraphQLString,
} from 'graphql';

export const ReportCategoryType: any = new GraphQLObjectType({
  name: 'reportCategory',
  fields: () => ({
    id: { type: GraphQLID },
    name: { type: GraphQLString },
  }),
});
