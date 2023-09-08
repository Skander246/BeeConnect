import { ROLE } from '@libs/auth';

import { GraphQLGetRequest } from '../../request/GraphQLGetRequest';
import { GraphQLListRequest } from '../../request/GraphQLListRequest';
import { CompanyType } from './company.type';
import { GraphQLRequest } from '../../request/GraphQLRequest';
import { objectIdArg } from '@utils/reg';
import prisma from '@libs/db/prisma';

export default {
  companies: new GraphQLListRequest({
    model: 'company',
    type: CompanyType,
    authorizationRoles: [ROLE.ALL],
  }),
  company: new GraphQLGetRequest({
    model: 'company',
    type: CompanyType,
    pre: async (args, req) => {
      return { ...args, id: Number(args.id) };
    },
    authorizationRoles: [ROLE.ALL],
  }),
  companyByUserId: new GraphQLRequest({
    model: 'company',
    type: CompanyType,
    args: {
      userId: objectIdArg,
    },
    authorizationRoles: [ROLE.ALL],
    resolve: async (args) => {
      const { userId } = args;

      const company = await prisma.company.findUnique({
        where: { userId: Number(userId) },
      });

      return company;
    },
  }),
};
