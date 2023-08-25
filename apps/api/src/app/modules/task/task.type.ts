import {
  GraphQLBoolean,
  GraphQLEnumType,
  GraphQLInt,
  GraphQLID,
  GraphQLObjectType,
  GraphQLString,
} from 'graphql/type';

import { Task } from '@prisma/client';

export const TaskType: GraphQLObjectType<Task> = new GraphQLObjectType({
  name: 'task',
  fields: () => ({
    id: { type: GraphQLID },
    taskType: { type: TaskTypeEnum },
    userId: { type: GraphQLID },
    taskDate: { type: GraphQLString },
    quantity: { type: GraphQLInt },
    taskStatus: { type: TaskStatusEnum },
    address: { type: GraphQLString },
    isCompleted: { type: GraphQLBoolean },
  }),
});

export const TaskTypeEnum = new GraphQLEnumType({
  name: 'TaskTypeEnum',
  values: {
    PICKUP: { value: 'PICKUP' },
    DELIVERY: { value: 'DELIVERY' },
  },
});
export const TaskStatusEnum = new GraphQLEnumType({
  name: 'TaskStatusEnum',
  values: {
    PENDING: { value: 'PENDING' },
    ONGOING: { value: 'ONGOING' },
    COMPLETED: { value: 'COMPLETED' },
    REFUSED: { value: 'REFUSED' },
  },
});
