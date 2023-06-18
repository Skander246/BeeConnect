import { ROLE } from '@libs/auth';

import { GraphQLGetRequest } from '../../request/GraphQLGetRequest';
import { GraphQLListRequest } from '../../request/GraphQLListRequest';
import { CompanyType } from './company.type';

export default {
  companies: new GraphQLListRequest({
    model: 'company',
    type: CompanyType,
    authorizationRoles: [ROLE.ADMIN],
  }),
  company: new GraphQLGetRequest({
    model: 'company',
    type: CompanyType,
    authorizationRoles: [ROLE.ADMIN],
  }),
};
