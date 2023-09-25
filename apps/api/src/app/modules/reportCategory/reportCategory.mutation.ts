import zod from 'zod';

import { ROLE } from '@libs/auth';
import { Company } from '@prisma/client';
import {
  GraphQLCreateRequest,
  GraphQLDeleteRequest,
  GraphQLUpdateRequest,
} from '@request';

import { ReportCategoryType } from './reportCategory.type';

export default {
  createCategoryReport: new GraphQLCreateRequest({
    model: 'reportCategory',
    args: {
      title: zod.string().min(2),
    },
    type: ReportCategoryType,
    authorizationRoles: [ROLE.COMPANY],
    uploads: {
      icon: { required: true, multiple: false },
    },
    pre: async (args, request) => {
      return { ...args };
    },
  }),
};
