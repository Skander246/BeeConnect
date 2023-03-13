import bcrypt from 'bcryptjs';
import { add } from 'date-fns';

export default [
  {
    id: 1,
    user: 1,
    type: 'REFRESH',
    expires: add(new Date(), { days: 1 }),
    token: 'admin-refresh',
  },
  {
    id: 2,
    user: 2,
    type: 'REFRESH',
    expires: add(new Date(), { days: 1 }),
    token: 'client-refresh',
  },
].map((data) => ({ ...data, token: bcrypt.hashSync(data.token, 1) }));
