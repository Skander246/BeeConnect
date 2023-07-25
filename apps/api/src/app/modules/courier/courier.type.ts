import {
  GraphQLBoolean,
  GraphQLID,
  GraphQLList,
  GraphQLObjectType,
  GraphQLString,
} from 'graphql/type';

import { UserType } from '@modules/user/user.type';
import { Courier } from '@prisma/client';
import { GovernorateType } from '@modules/governorate/governorate.type';
import { VehicleType } from '@modules/vehicle/vehicle.type';

export const CourierType: GraphQLObjectType<Courier> = new GraphQLObjectType({
  name: 'courier',
  fields: () => ({
    id: { type: GraphQLID },
    userId: { type: GraphQLID },
    user: { type: UserType },
    phoneNumber: { type: GraphQLString },
    firstName: { type: GraphQLString },
    lastName: { type: GraphQLString },
    disponibility: { type: GraphQLBoolean },
    governorates: { type: new GraphQLList(GovernorateType) },
    vehicles: { type: new GraphQLList(VehicleType) },
  }),
});
