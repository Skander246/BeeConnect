import { ROLE } from '@libs/auth';
import { GraphQLGetRequest, GraphQLListRequest } from '@request';

import { NotificationType } from './notification.type';

export default {
  notifications: new GraphQLListRequest({
    model: 'notification',
    type: NotificationType,
    authorizationRoles: [ROLE.ALL],
  }),
  notification: new GraphQLGetRequest({
    model: 'notification',
    type: NotificationType,
    authorizationRoles: [ROLE.ALL],
  }),
};
