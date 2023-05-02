import { z } from 'zod';

import { Fragment } from '@libs/graphql';

export const TOKEN_FRAGMENT = new Fragment('Token', {
  tokenType: z.string(),
  accessToken: z.string(),
  refreshToken: z.string(),
  expiresIn: z.string(),
});
