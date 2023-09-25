import { ROLE } from '@libs/auth';
import { GraphQLGetRequest, GraphQLListRequest } from '@request';

import { ReportTypeType } from './reportType.type';
import { objectIdArg } from '@utils/reg';

export default {
  reportTypes: new GraphQLListRequest({
    model: 'reportType',
    type: ReportTypeType,
    args: {
      categoryId: objectIdArg.optional(),
    },
    pre: async ({ categoryId, ...args }, req) => {
      return {
        ...args,
        categoryId: Number(categoryId),
      };
    },
    authorizationRoles: [ROLE.ALL],
  }),
  reportType: new GraphQLGetRequest({
    model: 'reportType',
    type: ReportTypeType,
    authorizationRoles: [ROLE.ALL],
  }),
};
