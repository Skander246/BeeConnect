import { z } from 'zod';

import { Fragment } from '@libs/graphql';

export const TASK_FRAGMENT = new Fragment('task', {
  id: z.string(),
  taskType: z.enum(['PICKUP', 'DELIVERY']),
  userId: z.string(),
  taskDate: z.string(),
  quantity: z.number(),
  address: z.string(),
  isCompleted: z.boolean(),
});
