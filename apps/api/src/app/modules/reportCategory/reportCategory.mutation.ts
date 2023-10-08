import zod from 'zod';

import { ROLE } from '@libs/auth';
import { Company } from '@prisma/client';
import {
  GraphQLCreateRequest,
  GraphQLDeleteRequest,
  GraphQLUpdateRequest,
} from '@request';

import { ReportCategoryType } from './reportCategory.type';
import { objectIdArg } from '@utils/reg';

export default {
  createCategoryReport: new GraphQLCreateRequest({
    model: 'reportCategory',
    args: {
      title: zod.string().min(2),
    },
    type: ReportCategoryType,
    authorizationRoles: [ROLE.ADMIN],
    uploads: {
      icon: { required: true, multiple: false },
    },
    pre: async (args, request) => {
      return { ...args };
    },
  }),
  updateCategoryReport: new GraphQLUpdateRequest({
    model: 'reportCategory',
    args: {
      id: objectIdArg,
      code: zod.string().min(2).optional(),
      title: zod.string().min(2).optional(),
    },
    uploads: {
      icon: { required: false, multiple: false },
    },
    type: ReportCategoryType,
    authorizationRoles: [ROLE.ADMIN],
    query: async (args, req) => {
      return { id: Number(args.id) };
    },
  }),
  deleteCategoryReport: new GraphQLDeleteRequest({
    model: 'reportCategory',
    authorizationRoles: [ROLE.ADMIN],
  }),
};
