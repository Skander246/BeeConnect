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
    authorizationRoles: [ROLE.COMPANY],
    pre: async ({ categoryId, ...args }, req) => {
      return {
        ...args,
        categoryId: Number(categoryId),
      };
    },
  }),
};
