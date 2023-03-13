import bcrypt from 'bcryptjs';

import { isDev } from '@config/vars';

export default function hash(str: string, sync?: boolean) {
  const rounds = isDev ? 1 : 10;

  if (sync) {
    return bcrypt.hashSync(str, rounds);
  }

  return bcrypt.hash(str, rounds);
}
