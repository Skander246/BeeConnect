import {
  GraphQLBoolean,
  GraphQLID,
  GraphQLObjectType,
  GraphQLString,
} from 'graphql/type';

import { CompanyType } from '@modules/company/company.type';
import { CourierType } from '@modules/courier/courier.type';
import { Notification } from '@prisma/client';

export const NotificationType: GraphQLObjectType<Notification> =
  new GraphQLObjectType({
    name: 'notification',
    fields: () => ({
      id: { type: GraphQLID },
      content: { type: GraphQLString },
      ReactDOM: { type: GraphQLBoolean },
      courierId: { type: GraphQLID },
      courier: { type: CourierType },
      companyId: { type: GraphQLID },
      company: { type: CompanyType },
    }),
  });
