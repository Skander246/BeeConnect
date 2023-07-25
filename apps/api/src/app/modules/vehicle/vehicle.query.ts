import { ROLE } from '@libs/auth';
import { Prisma } from '@prisma/client';
import { GraphQLGetRequest, GraphQLListRequest } from '@request';
import { objectIdArg } from '@utils/reg';

import { VehicleType } from './vehicle.type';

export default {
  vehicles: new GraphQLListRequest({
    model: 'vehicle',
    type: VehicleType,
    authorizationRoles: [ROLE.ALL],
  }),
  vehicle: new GraphQLGetRequest({
    model: 'vehicle',
    type: VehicleType,
    authorizationRoles: [ROLE.ALL],
  }),
};
