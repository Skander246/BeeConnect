import { ROLE } from '@libs/auth';
import { GraphQLGetRequest, GraphQLListRequest } from '@request';

import { GovernorateType } from './governorate.type';

export default {
  governorates: new GraphQLListRequest({
    model: 'governorate',
    type: GovernorateType,
    authorizationRoles: [ROLE.ALL],
  }),
  governorate: new GraphQLGetRequest({
    model: 'governorate',
    type: GovernorateType,
    authorizationRoles: [ROLE.ALL],
  }),
};
