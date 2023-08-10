import { z } from 'zod';

import { ROLE } from '@libs/auth';
import { GraphQLCreateRequest, GraphQLUpdateRequest } from '@request';
import { objectIdArg } from '@utils/reg';

import { RatingType } from './rating.type';

export default {
  createRating: new GraphQLCreateRequest({
    model: 'rating',
    type: RatingType,
    args: {
      companyId: objectIdArg,
      courierId: objectIdArg,
      value: z.number(),
    },
    authorizationRoles: [ROLE.COMPANY],
  }),
  updateRating: new GraphQLUpdateRequest({
    model: 'rating',
    type: RatingType,
    args: {
      id: objectIdArg,
      value: z.number(),
    },
    authorizationRoles: [ROLE.COMPANY],
  }),
};
