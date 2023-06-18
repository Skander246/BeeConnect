import { z } from 'zod';

import { ROLE } from '@libs/auth';
import { Task_Type } from '@prisma/client';
import { GraphQLCreateRequest, GraphQLUpdateRequest } from '@request';
import { objectIdArg } from '@utils/reg';

import { TaskType } from './task.type';

export default {
  createTask: new GraphQLCreateRequest({
    model: 'task',
    type: TaskType,
    args: {
      address: z.string().min(1),
      taskDate: z.string(),
      quantity: z.number(),
      taskType: z.enum([Task_Type.DELIVERY, Task_Type.PICKUP]),
      employmentId: objectIdArg,
    },
    authorizationRoles: [ROLE.COMPANY],
  }),
  updateTask: new GraphQLUpdateRequest({
    model: 'task',
    type: TaskType,
    args: {
      id: objectIdArg,
      address: z.string().min(1).optional(),
      quantity: z.number(),
      taskType: z.enum([Task_Type.DELIVERY, Task_Type.PICKUP]),
      employmentId: objectIdArg.optional(),
    },
    authorizationRoles: [ROLE.COMPANY],
  }),
};
