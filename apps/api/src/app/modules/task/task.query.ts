import { ROLE } from '@libs/auth';

import { GraphQLGetRequest } from '../../request/GraphQLGetRequest';
import { GraphQLListRequest } from '../../request/GraphQLListRequest';
import { TaskType } from './task.type';
import { objectIdArg } from '@utils/reg';
import { z } from 'zod';
import { Prisma } from '@prisma/client';
export default {
  tasks: new GraphQLListRequest({
    model: 'task',
    type: TaskType,
    pre: async (args, req) => {
      if (req.user.role === 'COURIER') {
        return { ...args, employment: { courier: { userId: req.user.id } } };
      }

      return { ...args, employment: { company: { userId: req.user.id } } };
    },
    authorizationRoles: [ROLE.COURIER, ROLE.COMPANY],
  }),
  onGoingtasks: new GraphQLListRequest({
    model: 'task',
    type: TaskType,
    pre: async (args, req) => {
      const query: Prisma.TaskWhereInput = {
        status: 'ONGOING',
      };
      if (req.user.role === 'COURIER') {
        return {
          ...args,
          ...query,
          employment: { courier: { userId: req.user.id } },
        };
      }

      return {
        ...args,
        ...query,
        employment: { company: { userId: req.user.id } },
      };
    },
    authorizationRoles: [ROLE.COURIER, ROLE.COMPANY],
  }),
  tasksPerEmployment: new GraphQLListRequest({
    model: 'task',
    type: TaskType,
    args: {
      employmentId: z.array(objectIdArg),
    },
    pre: async ({ employmentId, ...args }, req) => {
      return {
        ...args,
        employmentId: Number(employmentId),
      };
    },
    authorizationRoles: [ROLE.ALL],
  }),
  task: new GraphQLGetRequest({
    model: 'task',
    type: TaskType,
    authorizationRoles: [ROLE.ALL],
  }),
};
