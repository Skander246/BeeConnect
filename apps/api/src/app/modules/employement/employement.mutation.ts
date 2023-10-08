import { z } from 'zod';

import { ROLE } from '@libs/auth';
import { GraphQLCreateRequest, GraphQLUpdateRequest } from '@request';
import { objectIdArg } from '@utils/reg';

import { EmployementType } from './employement.type';
import { Company, User } from '@prisma/client';
import prisma from '@libs/db/prisma';
import { UserInputError } from '@utils/errors';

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

export default {
  createEmployment: new GraphQLCreateRequest({
    model: 'employment',
    type: EmployementType,
    args: {
      companyId: objectIdArg,
      courierId: objectIdArg,
      startDate: z.string(),
      endDate: z.string(),
    },
    pre: async ({ courierId, companyId, ...args }, req) => {
      const company = await getUserClient(req.user);
      console.log('Fetched Company:', company);
      console.log('courierId:', courierId);
      console.log('companyId:', companyId);
      const existingEmployment = await prisma.employment.findFirst({
        where: {
          courierId: courierId,
          companyId: company.id,
          status: { equals: 'ONGOING' },
        },
      });
      console.log(existingEmployment);

      if (existingEmployment) {
        throw new UserInputError(
          'Employment already exists for this courier and company',
        );
      }
      const modifiedArgs = {
        ...args,
        courier: { connect: { id: courierId } },
        company: { connect: { id: company.id } },
      };

      return modifiedArgs;
    },
    authorizationRoles: [ROLE.COMPANY],
  }),
  updateEmployment: new GraphQLUpdateRequest({
    model: 'employment',
    type: EmployementType,
    args: {
      id: objectIdArg,
      startDate: z.string().optional(),
      endDate: z.string().optional(),
    },
    authorizationRoles: [ROLE.COMPANY],
  }),
  changeEmploymentStatus: new GraphQLUpdateRequest({
    model: 'employment',
    type: EmployementType,
    args: {
      id: objectIdArg,
    },
    pre: async ({ id }, req) => {
      const employment = await prisma.employment.findUnique({
        where: { id: Number(id) },
        include: { courier: true },
      });

      if (!employment) {
        throw new Error('Employment not found');
      }

      const ongoingEmployment = await prisma.employment.findFirst({
        where: {
          courierId: employment.courierId,
          status: 'ONGOING',
        },
      });
      if (ongoingEmployment) {
        throw new UserInputError('Vous avez déjà un emploi en cours');
      }

      const updatedEmployment = await prisma.employment.update({
        where: { id: Number(id) },
        data: { status: 'ONGOING', approved: true },
      });

      return updatedEmployment;
    },
    authorizationRoles: [ROLE.COMPANY, ROLE.COURIER, ROLE.ADMIN],
  }),
  refuseEmployment: new GraphQLUpdateRequest({
    model: 'employment',
    type: EmployementType,
    args: {
      id: objectIdArg,
    },
    pre: async ({ id }, req) => {
      const employment = await prisma.employment.findUnique({
        where: { id: Number(id) },
      });

      if (!employment) {
        throw new Error('Employment not found');
      }

      const updatedEmployment = await prisma.employment.update({
        where: { id: Number(id) },
        data: { status: 'REFUSED' },
      });

      return updatedEmployment;
    },
    authorizationRoles: [ROLE.COMPANY, ROLE.COURIER, ROLE.ADMIN],
  }),
};
