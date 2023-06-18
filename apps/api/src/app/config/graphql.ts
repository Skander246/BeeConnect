import { GraphQLObjectType, GraphQLSchema } from 'graphql';

import authQueries from '@modules/auth/auth.query';
import cityQueries from '@modules/city/city.query';
import companyQueries from '@modules/company/company.query';
import courierQueries from '@modules/courier/courier.query';
import employementQueries from '@modules/employement/employement.query';
import governorateQueries from '@modules/governorate/governorate.query';
import localityQueries from '@modules/locality/locality.query';
import taskQueries from '@modules/task/task.query';
import userQueries from '@modules/user/user.query';
import zoneQueries from '@modules/zone/zone.query';
import authMutations from '@modules/auth/auth.mutation';
import cityMutations from '@modules/city/city.mutation';
import companyMutations from '@modules/company/company.mutation';
import courierMutations from '@modules/courier/courier.mutation';
import employementMutations from '@modules/employement/employement.mutation';
import governorateMutations from '@modules/governorate/governorate.mutation';
import localityMutations from '@modules/locality/locality.mutation';
import taskMutations from '@modules/task/task.mutation';
import tokenMutations from '@modules/token/token.mutation';
import userMutations from '@modules/user/user.mutation';
import zoneMutations from '@modules/zone/zone.mutation';

function addModule(object: { [k: string]: any }, moduleName: string) {
  Object.entries(object).forEach(([_key, api]) => {
    api.module = moduleName;
  });

  return object;
}

export default () => {
  return new GraphQLSchema({
    query: new GraphQLObjectType({
      name: 'Query',
      fields: {
        ...addModule(authQueries, 'AUTH'),
        ...addModule(cityQueries, 'CITY'),
        ...addModule(companyQueries, 'COMPANY'),
        ...addModule(courierQueries, 'COURIER'),
        ...addModule(employementQueries, 'EMPLOYEMENT'),
        ...addModule(governorateQueries, 'GOVERNORATE'),
        ...addModule(localityQueries, 'LOCALITY'),
        ...addModule(taskQueries, 'TASK'),
        ...addModule(userQueries, 'USER'),
        ...addModule(zoneQueries, 'ZONE'),
      },
    }),
    mutation: new GraphQLObjectType({
      name: 'Mutation',
      fields: {
        ...addModule(authMutations, 'AUTH'),
        ...addModule(cityMutations, 'CITY'),
        ...addModule(companyMutations, 'COMPANY'),
        ...addModule(courierMutations, 'COURIER'),
        ...addModule(employementMutations, 'EMPLOYEMENT'),
        ...addModule(governorateMutations, 'GOVERNORATE'),
        ...addModule(localityMutations, 'LOCALITY'),
        ...addModule(taskMutations, 'TASK'),
        ...addModule(tokenMutations, 'TOKEN'),
        ...addModule(userMutations, 'USER'),
        ...addModule(zoneMutations, 'ZONE'),
      },
    }),
  });
};
