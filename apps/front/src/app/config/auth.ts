import { PickDeep } from '@libs/graphql';
import { AUTH_FRAGMENT } from '@libs/requests/auth/types';

export const AUTH_PATHS = [
  'user.id',
  'user.email',
  'user.isActive',
  'user.role',
  'user.username',
  
  'token.accessToken',
  'token.expiresIn',
  'token.tokenType',
  'token.refreshToken',
] satisfies (typeof AUTH_FRAGMENT._paths)[];

export type Auth = PickDeep<
  typeof AUTH_FRAGMENT._output,
  (typeof AUTH_PATHS)[number]
>;

export type User = Auth['user'];
export type Token = Auth['token'];
