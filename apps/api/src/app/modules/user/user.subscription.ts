import { UserType } from './user.type';
import { GraphQLID, GraphQLList } from 'graphql';
import { PubSub, withFilter } from 'graphql-subscriptions';
import {
  GraphQLRequest,
  GraphQLSubscription,
} from '../../request/GraphQLRequest';
import { ROLE } from '@libs/auth';
import { z } from 'zod';
import prisma from '@libs/db/prisma';
import { CourierType } from '@modules/courier/courier.type';

const userSub = new PubSub();

export default {
  updateCourierLocation: new GraphQLRequest(
    {
      type: UserType,
      args: {
        lng: z.number(),
        lat: z.number(),
      },
      authorizationRoles: [ROLE.COURIER],
      resolve: async (data, { user }) => {
        return prisma.courier.update({
          where: { userId: user.id },
          data,
        });
      },
    },
    ({ result }) => {
      console.log({ result });
      userSub.publish('UPDATE_USER_LOCATION', result);
      return result;
    },
  ),
  trackUser: new GraphQLSubscription({
    type: CourierType,
    authorizationRoles: [ROLE.COMPANY],
    args: {
      courierId: { type: GraphQLID },
    },
    resolve: (payload: any) => {
      return payload;
    },
    subscribe: withFilter(
      () => userSub.asyncIterator('UPDATE_USER_LOCATION'),
      (payload, variables) => {
        return Number(variables.courierId) === payload.id;
      },
    ),
  }),
};
