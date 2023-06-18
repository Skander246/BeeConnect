import { ROLE } from '@libs/auth';
import { GraphQLGetRequest, GraphQLListRequest } from '../../request';
import { EmployementType } from './employement.type';

export default {
  employments: new GraphQLListRequest({
    model: 'employment',
    type: EmployementType,
    authorizationRoles: [ROLE.ALL],
  }),
  employment: new GraphQLGetRequest({
    model: 'employment',
    type: EmployementType,
    authorizationRoles: [ROLE.ALL],
  }),
};
