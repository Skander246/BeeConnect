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
  {
    id: 3,
    password: 'Test123&',
    email: 'company@company.com',
    isActive: true,
    role: 'COMPANY',
    username: 'companybee',
  },
  {
    id: 4,
    password: 'Test123&',
    email: 'company@test.com',
    isActive: true,
    role: 'COMPANY',
    username: 'companyfake',
  },
  {
    id: 5,
    password: 'Test123&',
    email: 'courier@courier.com',
    isActive: true,
    role: 'COURIER',
    username: 'courierbee',
  },
  {
    id: 6,
    password: 'Test123&',
    email: 'courier@test.com',
    isActive: true,
    role: 'COURIER',
    username: 'courierfake',
  },
].map((user) => ({ ...user, password: bcrypt.hashSync(user.password, 1) }));
