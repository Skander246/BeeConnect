import { ROLE } from '@libs/auth';

import { GraphQLGetRequest } from '../../request/GraphQLGetRequest';
import { GraphQLListRequest } from '../../request/GraphQLListRequest';
import { CourierType } from './courier.type';

export default {
  couriers: new GraphQLListRequest({
    model: 'courier',
    type: CourierType,
    authorizationRoles: [ROLE.ALL],
  }),
  courier: new GraphQLGetRequest({
    model: 'courier',
    type: CourierType,
    authorizationRoles: [ROLE.ALL],
  }),
};
