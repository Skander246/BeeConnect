import { z } from 'zod';

import { Fragment } from '@libs/graphql';

export const RATING_FRAGMENT = new Fragment('rating', {
  id: z.string(),
  courierId: z.string(),
  companyId: z.string(),
  value: z.number(),
});
