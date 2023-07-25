import { ROLE } from '@libs/auth';
import { Prisma } from '@prisma/client';
import { GraphQLGetRequest, GraphQLListRequest } from '@request';
import { objectIdArg } from '@utils/reg';

import { AgencyType } from './agency.type';

export default {
  agencies: new GraphQLListRequest({
    model: 'agency',
    type: AgencyType,
    authorizationRoles: [ROLE.ALL],
  }),
  agency: new GraphQLGetRequest({
    model: 'agency',
    type: AgencyType,
    authorizationRoles: [ROLE.ALL],
  }),
};
