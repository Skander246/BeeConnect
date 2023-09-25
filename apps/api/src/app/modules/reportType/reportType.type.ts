import { GraphQLID, GraphQLObjectType, GraphQLString } from 'graphql';

import { serverUrl } from '@config/vars';
import { ReportCategoryType } from '@modules/reportCategory/reportCategory.type';
import { resolveUrl } from '@utils/url';

export const ReportTypeType = new GraphQLObjectType({
  name: 'ReportType',
  fields: {
    id: { type: GraphQLID },
    title: { type: GraphQLString },
    categoryId: { type: GraphQLID },
    category: { type: ReportCategoryType },
    icon: {
      type: GraphQLString,
      resolve: (type) => resolveUrl(serverUrl, 'public/' + type.icon),
    },
  },
});
