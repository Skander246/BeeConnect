import {
  GraphQLBoolean,
  GraphQLEnumType,
  GraphQLInt,
  GraphQLID,
  GraphQLObjectType,
  GraphQLString,
  GraphQLFloat,
} from 'graphql/type';

import { Task } from '@prisma/client';
import { CourierType } from '@modules/courier/courier.type';
import { EmployementType } from '@modules/employement/employement.type';

export const TaskType: GraphQLObjectType<Task> = new GraphQLObjectType({
  name: 'task',
  fields: () => ({
    id: { type: GraphQLID },
    employmentId: { type: GraphQLID },
    employment: { type: EmployementType },
    taskDate: { type: GraphQLFloat },
    description: { type: GraphQLString },
    latitude: { type: GraphQLFloat },
    longitude: { type: GraphQLFloat },

    quantity: { type: GraphQLInt },
    status: { type: MissionStatusEnum },
    address: { type: GraphQLString },
    isCompleted: { type: GraphQLBoolean },
  }),
});

export const MissionStatusEnum = new GraphQLEnumType({
  name: 'MissionStatusEnum',
  values: {
    PENDING: { value: 'PENDING' },
    ONGOING: { value: 'ONGOING' },
    COMPLETED: { value: 'COMPLETED' },
    REFUSED: { value: 'REFUSED' },
  },
});
