import { z } from 'zod';

import { ROLE } from '@libs/auth';
import { GraphQLRequest } from '@request';
import { objectIdArg } from '@utils/reg';

import { CourierType } from './courier.type';
import prisma from '@libs/db/prisma';
import { UserInputError } from '@utils/errors';
import updateManyToMany from '@utils/updateManyToMany';

export default {
  updateCourier: new GraphQLRequest({
    model: 'courier',
    type: CourierType,
    resolve: async (
      { id, governorates: governoratesIds, ...args },
      { user },
    ) => {
      const courier = await prisma.courier.findFirst({
        where: { id: Number(id), userId: user.id },
        include: { governorates: true },
      });

      if (!courier) throw new UserInputError('Courier not found');
      const localities = await prisma.locality.findMany({
        where: {
          OR: [{ id: { in: governoratesIds?.map(Number) } }],
        },
        select: { id: true },
      });

      const [_governorateCourier, updatedCourier] = await updateManyToMany({
        model: 'courier',
        relationModel: 'localityZone',
        localField: 'courierId',
        foreignField: 'governorateId',
        relationKey: 'governorates',
        id: courier.id,
        relationIds: governorates.map((gov) => gov.id),
        updateArgs: {
          ...args,
        },
      });

      return updatedCourier;
    },
    args: {
      id: objectIdArg,
      phoneNumber: z.string().max(8).min(8).optional(),
      firstName: z.string().optional(),
      lastName: z.string().optional(),
      governorates: z.array(objectIdArg).optional(),
    },
    authorizationRoles: [ROLE.ADMIN, ROLE.COURIER],
  }),
};
