import { Prisma } from '@prisma/client';

export default [
  {
    id: 1,
    title: 'Account hacked',
    categoryId: 1,

    icon: 'account.svg',
  },
  {
    id: 2,
    title: "Can't log in",
    categoryId: 1,
    icon: 'user-block.svg',
  },
  {
    id: 3,
    title: 'Change account detail',
    categoryId: 1,
    icon: 'user-settings.svg',
  },
  {
    id: 4,
    title: 'Not listed here',
    categoryId: 1,
    icon: '/info-outline.svg',
  },
  {
    id: 5,
    title: 'Purchase failure',
    categoryId: 2,
    icon: 'purchases-return.svg',
  },
  {
    id: 6,
    title: 'Repay a charge back',
    categoryId: 2,
    icon: 'purchase-tag-alt.svg',
  },
  {
    id: 7,
    title: 'Refunds',
    categoryId: 2,
    icon: 'refund.svg',
  },
  {
    id: 8,
    title: 'Not listed here',
    categoryId: 2,
    icon: 'info-outline.svg',
  },
  {
    id: 9,
    title: 'Pick up',
    categoryId: 3,
    icon: 'user.svg',
  },
  {
    id: 10,
    title: 'Delivery',
    categoryId: 3,
    icon: 'user.svg',
  },
  {
    id: 11,
    title: 'Console',
    categoryId: 3,
    icon: 'user.svg',
  },
  {
    id: 12,
    title: 'Not listed here',
    categoryId: 3,
    icon: 'user.svg',
  },
] satisfies Prisma.ReportTypeCreateManyInput[];
