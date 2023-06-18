import { z } from 'zod';

import { ROLE } from '@libs/auth';
import { GraphQLCreateRequest, GraphQLUpdateRequest } from '@request';
import { objectIdArg } from '@utils/reg';

import { EmployementType } from './employement.type';

export default {
  createEmployment: new GraphQLCreateRequest({
    model: 'employment',
    type: EmployementType,
    args: {
      companyId: objectIdArg,
      employeeId: objectIdArg,
      startDate: z.string(),
      endDate: z.string().optional(),
    },
    authorizationRoles: [ROLE.COMPANY],
  }),
  updateEmployment: new GraphQLUpdateRequest({
    model: 'employment',
    type: EmployementType,
    args: {
      id: objectIdArg,
      startDate: z.string().optional(),
      endDate: z.string().optional(),
    },
    authorizationRoles: [ROLE.COMPANY],
  }),
};
