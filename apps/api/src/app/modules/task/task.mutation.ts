import { z } from 'zod';

import { ROLE } from '@libs/auth';
import { GraphQLCreateRequest, GraphQLUpdateRequest } from '@request';
import { objectIdArg } from '@utils/reg';

import { TaskType } from './task.type';
import { UserInputError } from '@utils/errors';
import prisma from '@libs/db/prisma';

export default {
  createTask: new GraphQLCreateRequest({
    model: 'task',
    type: TaskType,
    args: {
      address: z.string().min(1),
      latitude: z.number(),
      longitude: z.number(),
      taskDate: z.string().optional(),
      status: z.enum(['PENDING', 'ONGOING', 'REFUSED', 'COMPLETED']).optional(),
      description: z.string().optional(),
      quantity: z.number().int(),
      employmentId: objectIdArg,
    },
    pre: async ({ employmentId, ...args }) => {
      return { ...args, employmentId: Number(employmentId) };
    },
    authorizationRoles: [ROLE.COMPANY, ROLE.COURIER],
  }),
  updateTask: new GraphQLUpdateRequest({
    model: 'task',
    type: TaskType,
    args: {
      id: objectIdArg,
      address: z.string().min(1).optional(),
      quantity: z.number(),
      employmentId: objectIdArg.optional(),
    },
    authorizationRoles: [ROLE.COMPANY],
  }),
  changeTaskStatus: new GraphQLUpdateRequest({
    model: 'task',
    type: TaskType,
    args: {
      id: objectIdArg,
    },
    pre: async ({ id }, req) => {
      const task = await prisma.task.findUnique({
        where: { id: Number(id) },
        include: { employment: true },
      });

      if (!task) {
        throw new Error('Employment not found');
      }

      const updateTask = await prisma.task.update({
        where: { id: Number(id) },
        data: { status: 'ONGOING' },
      });

      return updateTask;
    },
    authorizationRoles: [ROLE.COMPANY, ROLE.COURIER, ROLE.ADMIN],
  }),
  CompleteTask: new GraphQLUpdateRequest({
    model: 'task',
    type: TaskType,
    args: {
      id: objectIdArg,
    },
    pre: async ({ id }, req) => {
      const task = await prisma.task.findUnique({
        where: { id: Number(id) },
        include: { employment: true },
      });

      if (!task) {
        throw new Error('task not found');
      }

      const updateTask = await prisma.task.update({
        where: { id: Number(id) },
        data: { status: 'COMPLETED' },
      });

      return updateTask;
    },
    authorizationRoles: [ROLE.COMPANY, ROLE.COURIER, ROLE.ADMIN],
  }),
};
