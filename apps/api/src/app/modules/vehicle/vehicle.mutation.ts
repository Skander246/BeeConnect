import z from 'zod';

import { ROLE } from '@libs/auth';
import prisma from '@libs/db/prisma';
import {
  GraphQLCreateRequest,
  GraphQLUpdateRequest,
  GraphQLDeleteRequest,
} from '@request';
import { v2 as cloudinary } from 'cloudinary'; // Import the v2 instance

import { UserInputError } from '@utils/errors';
import { objectIdArg } from '@utils/reg';

import { VehicleType } from './vehicle.type';

cloudinary.config({
  cloud_name: 'pfe',
  api_key: '653935625721151',
  api_secret: 'w5N319lPFVPWsNN4HO9ij2Suy0I',
});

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
    pre: async ({ brandId, modelId, courierId, image, ...args }) => {
      const vehicle = await prisma.vehicle.findUnique({
        where: { registrationNumber: args.registrationNumber },
      });

      if (vehicle) {
        throw new UserInputError('Vehicle Already exist!', {
          registrationNumber: '1',
        });
      }
      if (image) {
        try {
          const uploadedImage = await cloudinary.uploader.upload(image, {
            folder: 'vehicle_images',
          });

          const updatedArgs = {
            ...args,
            image: uploadedImage.secure_url,
          };

          return {
            ...updatedArgs,
            brandId: Number(brandId),
            modelId: Number(modelId),
            courierId: Number(courierId),
          };
        } catch (error) {
          console.error('Image upload error:', error);
        }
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
