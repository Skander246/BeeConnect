import { z } from 'zod';

import { Document } from '@libs/graphql';

import { TASK_FRAGMENT } from './types';

export const TASKS_QUERY = new Document({
  operationName: 'tasks',
  schema: {
    count: z.number(),
    offset: z.number(),
    data: [TASK_FRAGMENT],
    limit: z.number(),
  },
  operationType: 'query',
  variables: {
    offset: { type: z.number().optional() },
    limit: { type: z.number().optional() },
    sort: { type: z.string().optional() },
    order: { type: z.string().optional() },
  },
});

export const ON_GOINGTASKS_QUERY = new Document({
  operationName: 'onGoingtasks',
  schema: {
    count: z.number(),
    offset: z.number(),
    data: [TASK_FRAGMENT],
    limit: z.number(),
  },
  operationType: 'query',
  variables: {
    offset: { type: z.number().optional() },
    limit: { type: z.number().optional() },
    sort: { type: z.string().optional() },
    order: { type: z.string().optional() },
  },
});

export const TASKS_PER_EMPLOYMENT_QUERY = new Document({
  operationName: 'tasksPerEmployment',
  schema: {
    count: z.number(),
    offset: z.number(),
    data: [TASK_FRAGMENT],
    limit: z.number(),
  },
  operationType: 'query',
  variables: {
    offset: { type: z.number().optional() },
    limit: { type: z.number().optional() },
    sort: { type: z.string().optional() },
    order: { type: z.string().optional() },
    employmentId: { type: z.array(z.string()), name: 'ID' },
  },
});

export const TASK_QUERY = new Document({
  operationName: 'task',
  schema: TASK_FRAGMENT,
  operationType: 'query',
  variables: {
    id: { type: z.string(), name: 'ID' },
  },
});

export const CREATE_TASK_MUTATION = new Document({
  operationName: 'createTask',
  schema: TASK_FRAGMENT,
  operationType: 'mutation',
  variables: {
    address: { type: z.string() },
    latitude: { type: z.number(), name: 'Float' },
    longitude: { type: z.number(), name: 'Float' },
    taskDate: { type: z.string().optional() },
    status: { type: z.string().optional() },
    description: { type: z.string().optional() },
    quantity: { type: z.number() },
    employmentId: { type: z.string(), name: 'ID' },
  },
});

export const UPDATE_TASK_MUTATION = new Document({
  operationName: 'updateTask',
  schema: TASK_FRAGMENT,
  operationType: 'mutation',
  variables: {
    id: { type: z.string(), name: 'ID' },
    address: { type: z.string().optional() },
    quantity: { type: z.number(), name: 'Float' },
    employmentId: { type: z.string().optional(), name: 'ID' },
  },
});

export const CHANGE_TASK_STATUS_MUTATION = new Document({
  operationName: 'changeTaskStatus',
  schema: TASK_FRAGMENT,
  operationType: 'mutation',
  variables: {
    id: { type: z.string(), name: 'ID' },
  },
});

export const COMPLETE_TASK_MUTATION = new Document({
  operationName: 'CompleteTask',
  schema: TASK_FRAGMENT,
  operationType: 'mutation',
  variables: {
    id: { type: z.string(), name: 'ID' },
  },
});
