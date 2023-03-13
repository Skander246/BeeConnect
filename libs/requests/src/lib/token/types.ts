import { z } from 'zod';

import { Fragment, FragmentType } from '@libs/graphql';

export const TOKEN_FRAGMENT = new Fragment('Token', {
  tokenType: z.string(),
  accessToken: z.string(),
  refreshToken: z.string(),
  expiresIn: z.string(),
});

export type Token = FragmentType<typeof TOKEN_FRAGMENT>;
