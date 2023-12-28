import { z } from 'zod';

import { Document } from '@libs/graphql';

import { VEHICLE_FRAGMENT } from './types';

export const VEHICLES_QUERY = new Document({
  operationName: 'vehicles',
  schema: {
    count: z.number(),
    offset: z.number(),
    data: [VEHICLE_FRAGMENT],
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

export const VEHICLE_QUERY = new Document({
  operationName: 'vehicle',
  schema: VEHICLE_FRAGMENT,
  operationType: 'query',
  variables: {
    id: { type: z.string(), name: 'ID' },
  },
});

export const CREATE_VEHICLE_MUTATION = new Document({
  operationName: 'createVehicle',
  schema: VEHICLE_FRAGMENT,
  operationType: 'mutation',
  variables: {
    registrationNumber: { type: z.string() },
    capacity: { type: z.number(), name: 'Float' },
    brandId: { type: z.string(), name: 'ID' },
    modelId: { type: z.string(), name: 'ID' },
    courierId: { type: z.string().optional(), name: 'ID' },
  },
  uploads: { image: { required: true, multiple: false } },
});

export const UPDATE_VEHICLE_MUTATION = new Document({
  operationName: 'updateVehicle',
  schema: VEHICLE_FRAGMENT,
  operationType: 'mutation',
  variables: {
    id: { type: z.string(), name: 'ID' },
    registrationNumber: { type: z.string() },
    capacity: { type: z.number(), name: 'Float' },
    brandId: { type: z.string(), name: 'ID' },
    modelId: { type: z.string(), name: 'ID' },
  },
  uploads: { image: { required: false, multiple: false } },
});

export const DELETE_VEHICLE_MUTATION = new Document({
  operationName: 'deleteVehicle',
  schema: z.string(),
  operationType: 'mutation',
  variables: {
    id: { type: z.string().optional(), name: 'ID' },
    ids: { type: z.array(z.string()).optional(), name: 'ID' },
  },
});
