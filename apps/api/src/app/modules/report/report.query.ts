import { ROLE } from '@libs/auth';
import { GraphQLGetRequest, GraphQLListRequest } from '@request';

import { ReportType } from './report.type';

export default {
  reports: new GraphQLListRequest({
    model: 'report',
    type: ReportType,
    pre: async (args, req) => {
      if (req.user.role === ROLE.COMPANY) {
        return { ...args, company: { userId: req.user.id } };
      } else {
        return { ...args, courier: { userId: req.user.id } };
      }
    },
    authorizationRoles: [ROLE.ALL],
  }),
  allreports: new GraphQLListRequest({
    model: 'report',
    type: ReportType,
    authorizationRoles: [ROLE.ADMIN],
  }),
  report: new GraphQLGetRequest({
    model: 'report',
    type: ReportType,
    authorizationRoles: [ROLE.ALL],
  }),
};
