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

import { BrandType } from './brand.type';

export default {
  createBrand: new GraphQLCreateRequest({
    model: 'brand',
    type: BrandType,
    args: { name: z.string().min(2) },
    pre: async (args) => {
      return args;
    },
    authorizationRoles: [ROLE.ALL],
  }),
  updateBrand: new GraphQLUpdateRequest({
    model: 'brand',
    type: BrandType,
    args: {
      id: objectIdArg,
      name: z.string().min(2),
    },
    authorizationRoles: [ROLE.ALL],
  }),
  deleteBrand: new GraphQLDeleteRequest({
    model: 'brand',
    authorizationRoles: [ROLE.ALL],
  }),
};
