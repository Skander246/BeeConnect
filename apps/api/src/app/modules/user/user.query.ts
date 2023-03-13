import { ROLE } from '@libs/auth';
import { ROLE as USER_ROLE } from '@prisma/client';
import { GraphQLListRequest, GraphQLGetRequest } from '@request';

import { UserType } from './user.type';

export default {
  users: new GraphQLListRequest({
    model: 'user',
    type: UserType,
    authorizationRoles: [ROLE.ADMIN],
    pre: (args) => ({ ...args, role: USER_ROLE.USER }),
  }),
  user: new GraphQLGetRequest({
    model: 'user',
    type: UserType,
    authorizationRoles: [ROLE.ADMIN],
  }),
};
