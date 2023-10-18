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
import { Company, User } from '@prisma/client';
async function getUserClient(user: User): Promise<Company> {
  const company = await prisma.company.findUnique({
    where: { userId: user.id },
  });
  if (!company) {
    throw new Error('Company data not found for the user');
  }
  return company;
}
export default {
  createAgency: new GraphQLCreateRequest({
    model: 'agency',
    type: AgencyType,
    args: {
      name: z.string().min(2),
      code: z.string().min(2),
      localityId: objectIdArg,
      companyId: objectIdArg,
    },
    pre: async ({ localityId, companyId, ...args }, req) => {
      const agency = await prisma.agency.findUnique({
        where: { code: args.code },
      });
      const company = (await getUserClient(req.user)) as Company;

      if (agency) {
        throw new UserInputError('Agency Already exist!', {
          code: '1',
        });
      }

      return {
        ...args,
        companyId: company.id,
        localityId: localityId,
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
    pre: async ({ id, companyId, localityId, ...args }) => {
      return {
        ...args,
        companyId: Number(companyId),
        localityId: Number(localityId),
      };
    },
    authorizationRoles: [ROLE.ALL],
  }),
  deleteAgency: new GraphQLDeleteRequest({
    model: 'agency',
    authorizationRoles: [ROLE.ALL],
  }),
};
