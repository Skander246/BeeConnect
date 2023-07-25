import { ROLE } from '@libs/auth';
import { Prisma } from '@prisma/client';
import { GraphQLGetRequest, GraphQLListRequest } from '@request';
import { objectIdArg } from '@utils/reg';

import { BrandType } from './brand.type';

export default {
  brands: new GraphQLListRequest({
    model: 'brand',
    type: BrandType,

    authorizationRoles: [ROLE.ALL],
  }),
  brand: new GraphQLGetRequest({
    model: 'brand',
    type: BrandType,
    authorizationRoles: [ROLE.ALL],
  }),
};
