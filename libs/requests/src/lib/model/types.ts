import { z } from 'zod';

import { Fragment } from '@libs/graphql';

export const MODEL_FRAGMENT = new Fragment('model', {
  id: z.string(),
  name: z.string(),
  brands: [{ id: z.string(), name: z.string() }],
});
