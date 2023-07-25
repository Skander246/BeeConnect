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

import { AgencyType } from './agency.type';

export default {
  createAgency: new GraphQLCreateRequest({
    model: 'agency',
    type: AgencyType,
    args: {
      name: z.string().min(2),
      code: z.string().min(2),
      companyId: objectIdArg,
      localityId: objectIdArg,
    },
    pre: async ({ companyId, localityId, ...args }) => {
      const agency = await prisma.agency.findUnique({
        where: { code: args.code },
      });

      if (agency) {
        throw new UserInputError('Agency Already exist!', {
          code: '1',
        });
      }

      return {
        ...args,
        companyId: Number(companyId),
        localityId: Number(localityId),
      };
    },
    authorizationRoles: [ROLE.ALL],
  }),
  updateAgency: new GraphQLUpdateRequest({
    model: 'agency',
    type: AgencyType,
    args: {
      id: objectIdArg,
      name: z.string().min(2),
      code: z.string().min(2),
      companyId: objectIdArg,
      localityId: objectIdArg,
    },
    pre: async ({ companyId, localityId, ...args }) => {
      const agency = await prisma.agency.findUnique({
        where: { code: args.code },
      });

      if (agency) {
        throw new UserInputError('Agency Already exist!', {
          code: '1',
        });
      }

      return {
        ...args,
        companyId: Number(companyId),
        localityId: Number(localityId),
      };
    },
    authorizationRoles: [ROLE.ADMIN],
  }),
  deleteAgency: new GraphQLDeleteRequest({
    model: 'agency',
    authorizationRoles: [ROLE.ALL],
  }),
};
