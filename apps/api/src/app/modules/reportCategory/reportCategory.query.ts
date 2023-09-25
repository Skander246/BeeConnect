import { ROLE } from '@libs/auth';
import { GraphQLGetRequest, GraphQLListRequest } from '@request';

import { ReportCategoryType } from './reportCategory.type';

export default {
  reportCategories: new GraphQLListRequest({
    model: 'reportCategory',
    type: ReportCategoryType,
    authorizationRoles: [ROLE.ALL],
  }),
  reportCategory: new GraphQLGetRequest({
    model: 'reportCategory',
    type: ReportCategoryType,
    authorizationRoles: [ROLE.ALL],
  }),
};
