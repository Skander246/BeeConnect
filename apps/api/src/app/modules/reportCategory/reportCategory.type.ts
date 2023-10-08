import { CourierType } from '@modules/courier/courier.type';
import {
  GraphQLID,
  GraphQLList,
  GraphQLObjectType,
  GraphQLString,
} from 'graphql';
import { resolveUrl } from '@utils/url';
import { serverUrl } from '@config/vars';

export const ReportCategoryType: any = new GraphQLObjectType({
  name: 'reportCategory',
  fields: () => ({
    id: { type: GraphQLID },
    title: { type: GraphQLString },
    icon: {
      type: GraphQLString,
      resolve: (category) => resolveUrl(serverUrl, 'public/' + category.icon),
    },
  }),
});
