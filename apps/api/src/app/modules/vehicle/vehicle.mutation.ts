import z from 'zod';
import path from 'path';

import { ROLE } from '@libs/auth';
import prisma from '@libs/db/prisma';
import {
  GraphQLCreateRequest,
  GraphQLUpdateRequest,
  GraphQLDeleteRequest,
  GraphQLRequest,
} from '@request';
import { promises as fs } from 'fs';

import { UserInputError } from '@utils/errors';
import { objectIdArg } from '@utils/reg';

import { VehicleType } from './vehicle.type';
import { Courier, User } from '@prisma/client';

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
  createVehicle: new GraphQLCreateRequest({
    model: 'vehicle',
    type: VehicleType,
    args: {
      registrationNumber: z.string().min(2),
      capacity: z.number(),
      brandId: objectIdArg,
      modelId: objectIdArg,
      courierId: objectIdArg.optional(),
    },
    uploads: {
      image: { required: true, multiple: false },
    },
    pre: async ({ brandId, modelId, courierId, ...args }, req) => {
      const courier = (await getUserCourier(req.user)) as Courier;

      const vehicle = await prisma.vehicle.findUnique({
        where: { registrationNumber: args.registrationNumber },
      });

      if (vehicle) {
        throw new UserInputError('Vehicle Already exist!', {
          registrationNumber: '1',
        });
      }

      return {
        ...args,
        brandId: Number(brandId),
        modelId: Number(modelId),
        courierId: Number(courier.id),
      };
    },
    authorizationRoles: [ROLE.ALL],
  }),
  updateVehicle: new GraphQLUpdateRequest({
    model: 'vehicle',
    type: VehicleType,
    args: {
      id: objectIdArg,
      registrationNumber: z.string().min(2),
      capacity: z.number(),
      brandId: objectIdArg,
      modelId: objectIdArg,
    },
    uploads: {
      image: { required: false, multiple: false },
    },
    query: async (args, req) => {
      const courier = (await getUserCourier(req.user)) as Courier;

      return { id: Number(args.id), courierId: courier.id };
    },

    authorizationRoles: [ROLE.ALL],
  }),
  deleteVehicle: new GraphQLDeleteRequest({
    model: 'vehicle',
    authorizationRoles: [ROLE.ALL],
  }),
};
