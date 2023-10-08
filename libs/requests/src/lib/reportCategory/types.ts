import { z } from 'zod';

import { Fragment } from '@libs/graphql';

export const REPORT_CATEGORY_FRAGMENT = new Fragment('reportCategory', {
  id: z.string(),
  title: z.string(),
  icon: z.string(),
});
