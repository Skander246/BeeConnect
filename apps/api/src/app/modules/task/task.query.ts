import { ROLE } from '@libs/auth';

import { GraphQLGetRequest } from '../../request/GraphQLGetRequest';
import { GraphQLListRequest } from '../../request/GraphQLListRequest';
import { TaskType } from './task.type';

export default {
  tasks: new GraphQLListRequest({
    model: 'task',
    type: TaskType,
    authorizationRoles: [ROLE.ALL],
  }),
  task: new GraphQLGetRequest({
    model: 'task',
    type: TaskType,
    authorizationRoles: [ROLE.ALL],
  }),
};
