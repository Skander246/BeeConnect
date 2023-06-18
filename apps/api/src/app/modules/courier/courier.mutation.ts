import { z } from 'zod';

import { ROLE } from '@libs/auth';
import { GraphQLCreateRequest, GraphQLUpdateRequest } from '@request';
import { objectIdArg } from '@utils/reg';

import { CourierType } from './courier.type';

export default {
  updateCourier: new GraphQLUpdateRequest({
    model: 'courier',
    type: CourierType,
    args: {
      id: objectIdArg,
      phoneNumber: z.string().max(8).min(8).optional(),
      firstName: z.string().optional(),
      lastName: z.string().optional(),
    },
    authorizationRoles: [ROLE.ADMIN, ROLE.COURIER],
  }),
};
