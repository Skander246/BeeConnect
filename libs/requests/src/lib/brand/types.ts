import { z } from 'zod';

import { Fragment } from '@libs/graphql';

export const BRAND_FRAGMENT = new Fragment('brand', {
  id: z.string(),
  name: z.string(),
  models: [{ id: z.string(), name: z.string() }],
});
