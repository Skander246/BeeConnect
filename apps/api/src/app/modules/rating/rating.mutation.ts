import { z } from 'zod';

import { ROLE } from '@libs/auth';
import { GraphQLCreateRequest, GraphQLUpdateRequest } from '@request';
import { objectIdArg } from '@utils/reg';

import { RatingType } from './rating.type';
import { UserInputError } from '@utils/errors';
import { Company, User } from '@prisma/client';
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

export default {
  createRating: new GraphQLCreateRequest({
    model: 'rating',
    type: RatingType,
    args: {
      companyId: objectIdArg,
      courierId: objectIdArg,
      value: z.number().int(),
      comment: z.string().optional(),
    },
    pre: async ({ courierId, companyId, ...args }, req) => {
      const company = await getUserClient(req.user);
      console.log('Fetched Company:', company);
      console.log('courierId:', courierId);
      console.log('companyId:', companyId);

      const modifiedArgs = {
        ...args,
        courier: { connect: { id: Number(courierId) } },
        company: { connect: { id: company.id } },
      };

      return modifiedArgs;
    },
    authorizationRoles: [ROLE.COMPANY],
  }),
  updateRating: new GraphQLUpdateRequest({
    model: 'rating',
    type: RatingType,
    args: {
      id: objectIdArg,
      value: z.number(),
    },
    authorizationRoles: [ROLE.COMPANY],
  }),
};
