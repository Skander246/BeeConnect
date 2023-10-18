import { z } from 'zod';

import { ROLE } from '@libs/auth';
import {
  GraphQLCreateRequest,
  GraphQLDeleteRequest,
  GraphQLUpdateRequest,
} from '@request';
import { objectIdArg } from '@utils/reg';

import { CompanyType } from './company.type';

export default {
  updateCompany: new GraphQLUpdateRequest({
    model: 'company',
    type: CompanyType,
    args: {
      id: objectIdArg,
      phoneNumber: z.string().max(8).min(8).optional(),
      name: z.string().optional(),
      commercialName: z.string().optional(),
      adresse: z.string().optional(),
    },
    authorizationRoles: [ROLE.ADMIN, ROLE.COURIER],
  }),
  deleteCompany: new GraphQLDeleteRequest({
    model: 'company',
    authorizationRoles: [ROLE.ADMIN],
  }),
};
