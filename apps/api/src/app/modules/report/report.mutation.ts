import zod from 'zod';

import { ROLE } from '@libs/auth';
import {
  GraphQLCreateRequest,
  GraphQLDeleteRequest,
  GraphQLUpdateRequest,
} from '@request';
import { UserInputError } from '@utils/errors';
import { objectIdArg } from '@utils/reg';

import { ReportType } from './report.type';
import { Company, Courier, User } from '@prisma/client';
import prisma from '@libs/db/prisma';
async function getUserClient(user: User): Promise<Company> {
  // Implement the logic to fetch and return the company data based on user
  // For example, you might use Prisma to fetch the company data associated with the user.
  const company = await prisma.company.findUnique({
    where: { userId: user.id },
  });
  if (!company) {
    throw new Error('Company data not found for the user');
  }
  return company;
}
async function getUserCourier(user: User): Promise<Courier> {
  // Implement the logic to fetch and return the company data based on user
  // For example, you might use Prisma to fetch the company data associated with the user.
  const courier = await prisma.courier.findUnique({
    where: { userId: user.id },
  });
  if (!courier) {
    throw new Error('Company data not found for the user');
  }
  return courier;
}
export default {
  createReport: new GraphQLCreateRequest({
    model: 'report',
    args: {
      reportTypeId: objectIdArg,
      companyId: objectIdArg.optional(),
      courierId: objectIdArg.optional(),
      content: zod.string().min(2),
    },
    type: ReportType,
    authorizationRoles: [ROLE.ALL],
    pre: async ({ reportTypeId, courierId, companyId, ...args }, req) => {
      if (req.user.role === ROLE.COMPANY) {
        const company = (await getUserClient(req.user)) as Company;

        return {
          ...args,
          status: 'PENDING',
          content: args.content,
          companyId: Number(company.id),
          courierId: null,
          reportTypeId: Number(reportTypeId),
        };
      }
      const courier = (await getUserCourier(req.user)) as Courier;

      return {
        ...args,
        status: 'PENDING',
        content: args.content,
        companyId: null,
        courierId: Number(courier.id),
        reportTypeId: Number(reportTypeId),
      };
    },
  }),

  deleteReport: new GraphQLDeleteRequest({
    model: 'report',
    authorizationRoles: [ROLE.ALL],
  }),
};
