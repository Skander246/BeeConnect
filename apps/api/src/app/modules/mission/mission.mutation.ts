import { z } from 'zod';

import { ROLE } from '@libs/auth';
import {
  GraphQLCreateRequest,
  GraphQLDeleteRequest,
  GraphQLUpdateRequest,
} from '@request';
import { objectIdArg } from '@utils/reg';

import { Company, User } from '@prisma/client';
import prisma from '@libs/db/prisma';
import { UserInputError } from '@utils/errors';
import { MissionType } from './mission.type';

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
  createMission: new GraphQLCreateRequest({
    model: 'mission',
    type: MissionType,
    args: {
      companyId: objectIdArg,
      courierId: objectIdArg,
      date: z.string(),
      address: z.string().min(1),
      latitude: z.number(),
      longitude: z.number(),
      status: z.enum(['PENDING', 'ONGOING', 'REFUSED', 'COMPLETED']).optional(),
      quantity: z.number().int(),
      description: z.string(),
    },
    pre: async ({ courierId, companyId, ...args }, req) => {
      const company = await getUserClient(req.user);

      const ongoingEmployment = await prisma.courier.findFirst({
        where: {
          id: courierId,
          employments: { some: { status: { equals: 'ONGOING' } } },
        },
      });
      if (ongoingEmployment) {
        throw new UserInputError('Vous avez déjà un emploi en cours');
      }
      const modifiedArgs = {
        ...args,
        courierId: courierId,
        companyId: company.id,
      };

      return modifiedArgs;
    },
    authorizationRoles: [ROLE.COMPANY],
  }),
  updateMission: new GraphQLUpdateRequest({
    model: 'mission',
    type: MissionType,
    args: {
      id: objectIdArg,
    },
    authorizationRoles: [ROLE.COMPANY],
  }),
  changeMissionStatus: new GraphQLUpdateRequest({
    model: 'mission',
    type: MissionType,
    args: {
      id: objectIdArg,
    },
    pre: async ({ id }, req) => {
      const updatedMission = await prisma.mission.update({
        where: { id: id },
        data: { status: 'ONGOING' },
      });

      return updatedMission;
    },
    authorizationRoles: [ROLE.COMPANY, ROLE.COURIER, ROLE.ADMIN],
  }),
  endMissions: new GraphQLUpdateRequest({
    model: 'mission',
    type: MissionType,
    args: {
      id: objectIdArg,
    },
    pre: async ({ id }, req) => {
      const updatedMission = await prisma.mission.update({
        where: { id: id },
        data: { status: 'COMPLETED' },
      });

      return updatedMission;
    },
    authorizationRoles: [ROLE.COMPANY, ROLE.COURIER, ROLE.ADMIN],
  }),
  refusedMission: new GraphQLUpdateRequest({
    model: 'mission',
    type: MissionType,
    args: {
      id: objectIdArg,
    },
    pre: async ({ id }, req) => {
      const refusedMission = await prisma.mission.update({
        where: { id: id },
        data: { status: 'REFUSED' },
      });

      return refusedMission;
    },
    authorizationRoles: [ROLE.COMPANY, ROLE.COURIER, ROLE.ADMIN],
  }),
  deleteMission: new GraphQLDeleteRequest({
    model: 'mission',

    authorizationRoles: [ROLE.ALL],
  }),
};
