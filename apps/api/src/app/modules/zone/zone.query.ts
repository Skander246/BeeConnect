import { ROLE } from '@libs/auth';
import { GraphQLGetRequest, GraphQLListRequest } from '@request';

import { ZoneType } from './zone.type';

export default {
  zones: new GraphQLListRequest({
    model: 'zone',
    type: ZoneType,
    authorizationRoles: [ROLE.ALL],
  }),
  zone: new GraphQLGetRequest({
    model: 'zone',
    type: ZoneType,
    authorizationRoles: [ROLE.ALL],
  }),
};
