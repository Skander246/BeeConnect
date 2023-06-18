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
