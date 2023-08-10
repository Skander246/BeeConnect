import { ROLE } from '@libs/auth';
import { GraphQLGetRequest, GraphQLListRequest } from '../../request';
import { RatingType } from './rating.type';

export default {
  ratings: new GraphQLListRequest({
    model: 'rating',
    type: RatingType,
    authorizationRoles: [ROLE.ALL],
  }),
  rating: new GraphQLGetRequest({
    model: 'rating',
    type: RatingType,
    authorizationRoles: [ROLE.ALL],
  }),
};
