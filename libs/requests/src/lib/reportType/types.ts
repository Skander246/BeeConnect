import { z } from 'zod';

import { Fragment } from '@libs/graphql';

export const REPORT_TYPE_FRAGMENT = new Fragment('ReportType', {
  id: z.string(),
  title: z.string(),
  categoryId: z.string(),
  category: { id: z.string(), title: z.string(), icon: z.string() },
  icon: z.string(),
});
