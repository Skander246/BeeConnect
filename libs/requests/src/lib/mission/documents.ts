import { z } from 'zod';

import { Document } from '@libs/graphql';

import { MISSION_FRAGMENT } from './types';

export const MISSIONS_QUERY = new Document({
  operationName: 'missions',
  schema: {
    count: z.number(),
    offset: z.number(),
    data: [MISSION_FRAGMENT],
    limit: z.number(),
  },
  operationType: 'query',
  variables: {
    offset: { type: z.number().optional() },
    limit: { type: z.number().optional() },
    sort: { type: z.string().optional() },
    order: { type: z.string().optional() },
    startDate: { type: z.string().optional() },
    endDate: { type: z.string().optional() },
  },
});

export const MISSIONS_FOR_COURIER_QUERY = new Document({
  operationName: 'missionsForCourier',
  schema: {
    count: z.number(),
    offset: z.number(),
    data: [MISSION_FRAGMENT],
    limit: z.number(),
  },
  operationType: 'query',
  variables: {
    offset: { type: z.number().optional() },
    limit: { type: z.number().optional() },
    sort: { type: z.string().optional() },
    order: { type: z.string().optional() },
    startDate: { type: z.string().optional() },
    endDate: { type: z.string().optional() },
  },
});

export const PENDING_MISSIONS_QUERY = new Document({
  operationName: 'pendingMissions',
  schema: {
    count: z.number(),
    offset: z.number(),
    data: [MISSION_FRAGMENT],
    limit: z.number(),
  },
  operationType: 'query',
  variables: {
    offset: { type: z.number().optional() },
    limit: { type: z.number().optional() },
    sort: { type: z.string().optional() },
    order: { type: z.string().optional() },
    startDate: { type: z.string().optional() },
    endDate: { type: z.string().optional() },
  },
});

export const MISSION_QUERY = new Document({
  operationName: 'mission',
  schema: MISSION_FRAGMENT,
  operationType: 'query',
  variables: {
    id: { type: z.string(), name: 'ID' },
  },
});

export const CREATE_MISSION_MUTATION = new Document({
  operationName: 'createMission',
  schema: MISSION_FRAGMENT,
  operationType: 'mutation',
  variables: {
    companyId: { type: z.string(), name: 'ID' },
    courierId: { type: z.string(), name: 'ID' },
    date: { type: z.string() },
    address: { type: z.string() },
    latitude: { type: z.number(), name: 'Float' },
    longitude: { type: z.number(), name: 'Float' },
    status: { type: z.string().optional() },
    quantity: { type: z.number() },
    description: { type: z.string() },
  },
});

export const UPDATE_MISSION_MUTATION = new Document({
  operationName: 'updateMission',
  schema: MISSION_FRAGMENT,
  operationType: 'mutation',
  variables: {
    id: { type: z.string(), name: 'ID' },
  },
});

export const CHANGE_MISSION_STATUS_MUTATION = new Document({
  operationName: 'changeMissionStatus',
  schema: MISSION_FRAGMENT,
  operationType: 'mutation',
  variables: {
    id: { type: z.string(), name: 'ID' },
  },
});

export const END_MISSIONS_MUTATION = new Document({
  operationName: 'endMissions',
  schema: MISSION_FRAGMENT,
  operationType: 'mutation',
  variables: {
    id: { type: z.string(), name: 'ID' },
  },
});

export const REFUSED_MISSION_MUTATION = new Document({
  operationName: 'refusedMission',
  schema: MISSION_FRAGMENT,
  operationType: 'mutation',
  variables: {
    id: { type: z.string(), name: 'ID' },
  },
});

export const DELETE_MISSION_MUTATION = new Document({
  operationName: 'deleteMission',
  schema: z.string(),
  operationType: 'mutation',
  variables: {
    id: { type: z.string().optional(), name: 'ID' },
    ids: { type: z.array(z.string()).optional(), name: 'ID' },
  },
});
