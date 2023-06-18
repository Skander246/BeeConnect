import { z } from 'zod';

import { Fragment } from '@libs/graphql';

export const ZONE_FRAGMENT = new Fragment('zone', {
  id: z.string(),
  name: z.string(),
  governorates: [{ id: z.string(), name: z.string() }],
});
