import {
  GraphQLBoolean,
  GraphQLFloat,
  GraphQLID,
  GraphQLList,
  GraphQLObjectType,
  GraphQLString,
} from 'graphql/type';

import { UserType } from '@modules/user/user.type';
import { Courier } from '@prisma/client';
import { GovernorateType } from '@modules/governorate/governorate.type';
import { VehicleType } from '@modules/vehicle/vehicle.type';
import { EmployementType } from '@modules/employement/employement.type';
import { RatingType } from '@modules/rating/rating.type';
import { TaskType } from '@modules/task/task.type';

export const CourierType: GraphQLObjectType<Courier> = new GraphQLObjectType({
  name: 'courier',
  fields: () => ({
    id: { type: GraphQLID },
    userId: { type: GraphQLID },
    user: { type: UserType },
    phoneNumber: { type: GraphQLString },
    firstName: { type: GraphQLString },
    lastName: { type: GraphQLString },
    adresse: { type: GraphQLString },
    ratings: { type: new GraphQLList(RatingType) },
    disponibility: { type: GraphQLBoolean },
    tasks: { type: new GraphQLList(TaskType) },
    workingDays: { type: new GraphQLList(GraphQLString) },
    governorates: { type: new GraphQLList(GovernorateType) },
    employments: { type: new GraphQLList(EmployementType) },
    totalRating: { type: GraphQLFloat },
    vehicles: { type: new GraphQLList(VehicleType) },
    lng: { type: GraphQLFloat },
    lat: { type: GraphQLFloat },
  }),
});
