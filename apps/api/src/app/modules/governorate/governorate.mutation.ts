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

import { GovernorateType } from './governorate.type';

export default {
  createGovernorate: new GraphQLCreateRequest({
    model: 'governorate',
    type: GovernorateType,
    args: { name: z.string().min(2) },
    pre: async (args) => {
      const governorate = await prisma.governorate.findUnique({
        where: { name: args.name },
      });

      if (governorate) {
        throw new UserInputError('Governorate Already exist!', {
          name: '1',
        });
      }

      return args;
    },

    authorizationRoles: [ROLE.ADMIN],
  }),
  updateGovernorate: new GraphQLUpdateRequest({
    model: 'governorate',
    type: GovernorateType,
    args: {
      id: objectIdArg,
      name: z.string().min(2),
    },
    authorizationRoles: [ROLE.ADMIN],
  }),
  deleteGovernorate: new GraphQLDeleteRequest({
    model: 'governorate',
    authorizationRoles: [ROLE.ADMIN],
  }),
};
