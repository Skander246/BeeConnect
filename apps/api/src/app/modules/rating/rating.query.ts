import { ROLE } from '@libs/auth';
import {
  GraphQLGetRequest,
  GraphQLListRequest,
  GraphQLRequest,
} from '../../request';
import { RatingType } from './rating.type';
import { objectIdArg } from '@utils/reg';

export default {
  ratings: new GraphQLListRequest({
    model: 'rating',
    type: RatingType,
    args: {
      courierId: objectIdArg,
    },
    pre: async ({ courierId }) => {
      return {
        courierId: Number(courierId),
      };
    },
    authorizationRoles: [ROLE.ALL],
  }),
  rating: new GraphQLGetRequest({
    model: 'rating',
    type: RatingType,

    authorizationRoles: [ROLE.ALL],
  }),
};
