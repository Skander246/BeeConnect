import { ROLE } from '@libs/auth';

import { GraphQLGetRequest } from '../../request/GraphQLGetRequest';
import { GraphQLListRequest } from '../../request/GraphQLListRequest';
import { CompanyType } from './company.type';

export default {
  companies: new GraphQLListRequest({
    model: 'company',
    type: CompanyType,
    authorizationRoles: [ROLE.ALL],
  }),
  company: new GraphQLGetRequest({
    model: 'company',
    type: CompanyType,
    pre: async (args, req) => {
      return { ...args, id: Number(args.id) };
    },
    authorizationRoles: [ROLE.ALL],
  }),
};
