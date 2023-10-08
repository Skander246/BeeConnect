import zod from 'zod';

import { ROLE } from '@libs/auth';
import { Company } from '@prisma/client';
import {
  GraphQLCreateRequest,
  GraphQLUpdateRequest,
  GraphQLDeleteRequest,
} from '@request';
import { objectIdArg } from '@utils/reg';

import { ReportTypeType } from './reportType.type';

export default {
  createReportType: new GraphQLCreateRequest({
    model: 'reportType',
    args: {
      title: zod.string().min(2),
      categoryId: objectIdArg,
    },
    uploads: {
      icon: { required: true, multiple: false },
    },
    type: ReportTypeType,
    authorizationRoles: [ROLE.ADMIN],
    pre: async ({ categoryId, ...args }, req) => {
      return {
        ...args,
        categoryId: categoryId,
      };
    },
  }),
  updateReportType: new GraphQLUpdateRequest({
    model: 'reportType',
    args: {
      id: objectIdArg,
      title: zod.string().min(2),
      categoryId: objectIdArg,
    },
    type: ReportTypeType,
    uploads: {
      icon: { required: false, multiple: false },
    },
    authorizationRoles: [ROLE.ADMIN],
    query: async (args, req) => {
      return {
        id: args.id,
      };
    },
    pre: (args) => ({
      ...args,
      id: args.id,
      categoryId: args.categoryId,
    }),
  }),
  deleteReportType: new GraphQLDeleteRequest({
    model: 'reportType',
    authorizationRoles: [ROLE.ADMIN],
  }),
};
