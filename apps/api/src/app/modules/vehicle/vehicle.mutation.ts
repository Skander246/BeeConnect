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

export default {
  createVehicle: new GraphQLCreateRequest({
    model: 'vehicle',
    type: VehicleType,
    args: {
      registrationNumber: z.string().min(2),
      capacity: z.number(),
      image: z.string().optional(),
      brandId: objectIdArg,
      modelId: objectIdArg,
      courierId: objectIdArg,
    },
    pre: async ({ brandId, modelId, courierId, ...args }) => {
      const vehicle = await prisma.vehicle.findUnique({
        where: { registrationNumber: args.registrationNumber },
      });

      if (vehicle) {
        throw new UserInputError('Vehicle Already exist!', {
          registrationNumber: '1',
        });
      }
      if (args.image) {
        const imageData = Buffer.from(args.image, 'base64');

        const timestamp = Date.now();
        const fileExtension = args.image.split('/')[1].split(';')[0];
        const imageFilename = `${timestamp}.${fileExtension}`;
        const imageDir = path.join(__dirname, '../../uploads');

        await fs.mkdir(imageDir, { recursive: true });

        const imagePath = path.join(imageDir, imageFilename);

        await fs.writeFile(imagePath, imageData);

        args.image = imageFilename;
      }
      return {
        ...args,
        brandId: Number(brandId),
        modelId: Number(modelId),
        courierId: Number(courierId),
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
      courierId: objectIdArg,
    },
    pre: async ({ brandId, modelId, courierId, ...args }) => {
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
        courierId: Number(courierId),
      };
    },
    authorizationRoles: [ROLE.ALL],
  }),
  deleteVehicle: new GraphQLDeleteRequest({
    model: 'vehicle',
    authorizationRoles: [ROLE.ALL],
  }),
};
