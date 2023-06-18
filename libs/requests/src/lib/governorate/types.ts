import { z } from 'zod';

import { Fragment } from '@libs/graphql';

export const GOVERNORATE_FRAGMENT = new Fragment('Governorate', {
  id: z.string(),
  name: z.string(),
});
