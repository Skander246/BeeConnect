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

import { ZoneType } from './zone.type';

export default {
  createZone: new GraphQLCreateRequest({
    model: 'zone',
    type: ZoneType,
    args: {
      name: z.string().min(2),
      governorates: z.array(objectIdArg),
    },
    pre: async ({ governorates, ...args }, req) => {
      const zone = await prisma.zone.findUnique({
        where: { name: args.name },
      });

      if (zone) {
        throw new UserInputError('zone Already exist!', {
          name: '1',
        });
      }

      return {
        governorates: {
          connect: governorates.map((gov) => ({ id: Number(gov) })),
        },
        ...args,
      };
    },

    authorizationRoles: [ROLE.ADMIN],
  }),
  updateZone: new GraphQLUpdateRequest({
    model: 'zone',
    type: ZoneType,
    args: {
      id: objectIdArg,
      name: z.string().min(2),
    },
    authorizationRoles: [ROLE.ADMIN],
  }),
  deleteZone: new GraphQLDeleteRequest({
    model: 'zone',
    authorizationRoles: [ROLE.ADMIN],
  }),
};
