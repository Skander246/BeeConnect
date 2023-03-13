import bcrypt from 'bcryptjs';

export default [
  {
    id: 1,
    password: 'Test123&',
    email: 'admin@admin.com',
    isActive: true,
    role: 'ADMIN',
    username: 'admin',
  },
  {
    id: 2,
    password: 'Test123&',
    email: 'user@user.com',
    isActive: true,
    role: 'USER',
    username: 'user',
  },
].map((user) => ({ ...user, password: bcrypt.hashSync(user.password, 1) }));
