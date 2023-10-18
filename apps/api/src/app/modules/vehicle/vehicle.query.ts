import { ROLE } from '@libs/auth';
import { Prisma } from '@prisma/client';
import { GraphQLGetRequest, GraphQLListRequest } from '@request';
import { objectIdArg } from '@utils/reg';

import { VehicleType } from './vehicle.type';

export default {
  vehicles: new GraphQLListRequest({
    model: 'vehicle',
    type: VehicleType,
    pre: async (args, req) => {
      if (req.user.role === 'COURIER') {
        return { ...args, courier: { userId: req.user.id } };
      }

      return { ...args, company: { userId: req.user.id } };
    },
    authorizationRoles: [ROLE.ALL],
  }),
  vehicle: new GraphQLGetRequest({
    model: 'vehicle',
    type: VehicleType,
    authorizationRoles: [ROLE.ALL],
  }),
};
