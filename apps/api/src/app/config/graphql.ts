import { GraphQLObjectType, GraphQLSchema } from 'graphql';

import agencyQueries from '@modules/agency/agency.query';
import authQueries from '@modules/auth/auth.query';
import brandQueries from '@modules/brand/brand.query';
import cityQueries from '@modules/city/city.query';
import companyQueries from '@modules/company/company.query';
import courierQueries from '@modules/courier/courier.query';
import employementQueries from '@modules/employement/employement.query';
import governorateQueries from '@modules/governorate/governorate.query';
import localityQueries from '@modules/locality/locality.query';
import missionQueries from '@modules/mission/mission.query';
import modelQueries from '@modules/model/model.query';
import notificationQueries from '@modules/notification/notification.query';
import ratingQueries from '@modules/rating/rating.query';
import reportQueries from '@modules/report/report.query';
import reportCategoryQueries from '@modules/reportCategory/reportCategory.query';
import reportTypeQueries from '@modules/reportType/reportType.query';
import taskQueries from '@modules/task/task.query';
import userQueries from '@modules/user/user.query';
import vehicleQueries from '@modules/vehicle/vehicle.query';
import agencyMutations from '@modules/agency/agency.mutation';
import authMutations from '@modules/auth/auth.mutation';
import brandMutations from '@modules/brand/brand.mutation';
import cityMutations from '@modules/city/city.mutation';
import companyMutations from '@modules/company/company.mutation';
import courierMutations from '@modules/courier/courier.mutation';
import employementMutations from '@modules/employement/employement.mutation';
import governorateMutations from '@modules/governorate/governorate.mutation';
import localityMutations from '@modules/locality/locality.mutation';
import missionMutations from '@modules/mission/mission.mutation';
import modelMutations from '@modules/model/model.mutation';
import notificationMutations from '@modules/notification/notification.mutation';
import ratingMutations from '@modules/rating/rating.mutation';
import reportMutations from '@modules/report/report.mutation';
import reportCategoryMutations from '@modules/reportCategory/reportCategory.mutation';
import reportTypeMutations from '@modules/reportType/reportType.mutation';
import taskMutations from '@modules/task/task.mutation';
import tokenMutations from '@modules/token/token.mutation';
import userMutations from '@modules/user/user.mutation';
import vehicleMutations from '@modules/vehicle/vehicle.mutation';
import userSubscription from '@modules/user/user.subscription';

async function addModule(object: Record<string, any>, moduleName: string) {
  const gql = await Promise.all(
    Object.entries(object).map(async ([key, api]) => {
      api.module = moduleName;
      return { [key]: await api.getGQL() };
    }),
  );

  return gql.reduce((result, row) => ({ ...result, ...row }), {}) as Record<
    string,
    any
  >;
}

export default async () => {
  const [queries, mutations] = await Promise.all([
    Promise.all([
      addModule(agencyQueries, 'AGENCY'),
      addModule(authQueries, 'AUTH'),
      addModule(brandQueries, 'BRAND'),
      addModule(cityQueries, 'CITY'),
      addModule(companyQueries, 'COMPANY'),
      addModule(courierQueries, 'COURIER'),
      addModule(employementQueries, 'EMPLOYEMENT'),
      addModule(governorateQueries, 'GOVERNORATE'),
      addModule(localityQueries, 'LOCALITY'),
      addModule(missionQueries, 'MISSION'),
      addModule(modelQueries, 'MODEL'),
      addModule(notificationQueries, 'NOTIFICATION'),
      addModule(ratingQueries, 'RATING'),
      addModule(reportQueries, 'REPORT'),
      addModule(reportCategoryQueries, 'REPORT_CATEGORY'),
      addModule(reportTypeQueries, 'REPORT_TYPE'),
      addModule(taskQueries, 'TASK'),
      addModule(userQueries, 'USER'),
      addModule(vehicleQueries, 'VEHICLE'),
    ]),
    Promise.all([
      addModule(agencyMutations, 'AGENCY'),
      addModule(authMutations, 'AUTH'),
      addModule(brandMutations, 'BRAND'),
      addModule(cityMutations, 'CITY'),
      addModule(companyMutations, 'COMPANY'),
      addModule(courierMutations, 'COURIER'),
      addModule(employementMutations, 'EMPLOYEMENT'),
      addModule(governorateMutations, 'GOVERNORATE'),
      addModule(localityMutations, 'LOCALITY'),
      addModule(missionMutations, 'MISSION'),
      addModule(modelMutations, 'MODEL'),
      addModule(notificationMutations, 'NOTIFICATION'),
      addModule(ratingMutations, 'RATING'),
      addModule(reportMutations, 'REPORT'),
      addModule(reportCategoryMutations, 'REPORT_CATEGORY'),
      addModule(reportTypeMutations, 'REPORT_TYPE'),
      addModule(taskMutations, 'TASK'),
      addModule(tokenMutations, 'TOKEN'),
      addModule(userMutations, 'USER'),
      addModule(vehicleMutations, 'VEHICLE'),
      addModule(
        { updateCourierLocation: userSubscription.updateCourierLocation },
        'CORRIER',
      ),
    ]),
  ]);

  return new GraphQLSchema({
    query: new GraphQLObjectType({
      name: 'Query',
      fields: queries.reduce((result, row) => ({ ...result, ...row }), {}),
    }),
    mutation: new GraphQLObjectType({
      name: 'Mutation',
      fields: mutations.reduce((result, row) => ({ ...result, ...row }), {}),
    }),
    subscription: new GraphQLObjectType({
      name: 'Subscription',
      fields: {
        trackUser: userSubscription.trackUser,
      },
    }),
  });
};
