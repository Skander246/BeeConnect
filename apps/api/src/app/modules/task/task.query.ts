import { ROLE } from '@libs/auth';

import { GraphQLGetRequest } from '../../request/GraphQLGetRequest';
import { GraphQLListRequest } from '../../request/GraphQLListRequest';
import { TaskType } from './task.type';
import { objectIdArg } from '@utils/reg';
import { z } from 'zod';
export default {
  tasks: new GraphQLListRequest({
    model: 'task',
    type: TaskType,
    pre: async (args, req) => {
      return { ...args, employment: { courier: { userId: req.user.id } } };
    },
    authorizationRoles: [ROLE.ALL],
  }),
  tasksPerEmployment: new GraphQLListRequest({
    model: 'task',
    type: TaskType,
    args: {
      employmentId: z.array(objectIdArg),
    },
    authorizationRoles: [ROLE.ALL],
  }),
  task: new GraphQLGetRequest({
    model: 'task',
    type: TaskType,
    authorizationRoles: [ROLE.ALL],
  }),
};
