import z from 'zod';

import { ROLE } from '@libs/auth';
import prisma from '@libs/db/prisma';
import {
  GraphQLCreateRequest,
  GraphQLUpdateRequest,
  GraphQLDeleteRequest,
} from '@request';
import { UserInputError } from '@utils/errors';
import { objectIdArg } from '@utils/reg';

import { ModelType } from './model.type';

export default {
  createModel: new GraphQLCreateRequest({
    model: 'model',
    type: ModelType,
    args: { name: z.string().min(2) },
    pre: async (args) => {
      return args;
    },

    authorizationRoles: [ROLE.ALL],
  }),
  updateModel: new GraphQLUpdateRequest({
    model: 'model',
    type: ModelType,
    args: {
      id: objectIdArg,
      name: z.string().min(2),
    },
    authorizationRoles: [ROLE.ALL],
  }),
  deleteModel: new GraphQLDeleteRequest({
    model: 'model',
    authorizationRoles: [ROLE.ALL],
  }),
};
