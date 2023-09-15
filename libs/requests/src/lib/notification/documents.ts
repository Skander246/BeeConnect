import { z } from 'zod';

import { Document } from '@libs/graphql';

import { NOTIFICATION_FRAGMENT } from './types';

export const NOTIFICATIONS_QUERY = new Document({
  operationName: 'notifications',
  schema: {
    count: z.number(),
    offset: z.number(),
    data: [NOTIFICATION_FRAGMENT],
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

export const NOTIFICATION_QUERY = new Document({
  operationName: 'notification',
  schema: NOTIFICATION_FRAGMENT,
  operationType: 'query',
  variables: {
    id: { type: z.string(), name: 'ID' },
  },
});

export const CREATE_NOTIFICATION_MUTATION = new Document({
  operationName: 'createNotification',
  schema: NOTIFICATION_FRAGMENT,
  operationType: 'mutation',
  variables: {
    content: { type: z.string() },
    read: { type: z.boolean() },
    courierId: { type: z.string(), name: 'ID' },
    companyId: { type: z.string(), name: 'ID' },
  },
});
