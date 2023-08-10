import { z } from 'zod';
import { ROLE } from '@libs/auth';
import { GraphQLRequest, GraphQLUpdateRequest } from '@request';
import { objectIdArg } from '@utils/reg';
import { CourierType } from './courier.type';
import prisma from '@libs/db/prisma';
import { UserInputError } from '@utils/errors';

export default {
  updateCourier: new GraphQLRequest({
    model: 'courier',
    type: CourierType,
    resolve: async (
      { id, user, governorates: governoratesIds, ...args },
      { user: { id: userId, role } },
    ) => {
      const courier = await prisma.courier.findUnique({
        where: { id: Number(id) },
      });

      if (!courier) throw new UserInputError('Courier not found');

      const governorates = await prisma.governorate.findMany({
        where: { id: { in: governoratesIds?.map(Number) } },
      });
      if (governorates) {
        await prisma.governorateCourier.deleteMany({
          where: { courierId: Number(courier.id) },
        });
      }

      try {
        const updatedCourier = await prisma.courier.update({
          where: { id: Number(id) },
          data: {
            ...args,
            user: {
              update: {
                ...user,
              },
            },
            governorates: {
              createMany: {
                data: governorates.map((governorate) => ({
                  governorateId: governorate.id,
                })),
              },
            },
          },
          include: {
            governorates: true,
          },
        });

        return updatedCourier;
      } catch (error) {
        console.error('Error updating courier', error);
        throw new Error('Failed to update courier');
      }
    },
    args: {
      id: objectIdArg,
      phoneNumber: z.string().max(8).min(8).optional(),
      firstName: z.string().optional(),
      lastName: z.string().optional(),
      workingHoursStart: z.string().optional(),
      workingHoursEnd: z.string().optional(),
      workingDays: z.array(z.string()).optional(),
      user: z
        .object({
          email: z.string().email().optional(),
        })
        .optional(),
      governorates: z.array(objectIdArg).optional(),
    },
    authorizationRoles: [ROLE.ADMIN, ROLE.COURIER],
  }),
};
