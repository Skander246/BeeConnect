import { Prisma } from '@prisma/client';

export default [
  {
    id: 1,
    title: 'Compte',
    icon: 'user.svg',
  },
  {
    id: 2,
    title: 'Payments',
    icon: 'shopping.svg',
  },
  {
    id: 3,
    title: 'Technique',
    icon: 'technical.svg',
  },
] satisfies Prisma.ReportCategoryCreateManyInput[];
