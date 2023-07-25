import { ROLE } from '@libs/auth';
import { Prisma } from '@prisma/client';
import { GraphQLGetRequest, GraphQLListRequest } from '@request';
import { objectIdArg } from '@utils/reg';

import { ModelType } from './model.type';

export default {
  models: new GraphQLListRequest({
    model: 'model',
    type: ModelType,

    authorizationRoles: [ROLE.ALL],
  }),
  model: new GraphQLGetRequest({
    model: 'model',
    type: ModelType,
    authorizationRoles: [ROLE.ALL],
  }),
};
