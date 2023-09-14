import { GraphQLString, GraphQLBoolean, GraphQLID } from 'graphql';
import { GraphQLCreateRequest, GraphQLUpdateRequest } from '@request';
import { UserInputError } from '@utils/errors';
import prisma from '@libs/db/prisma';
import { ROLE } from '@libs/auth';

import { NotificationType } from './notification.type';
import { z } from 'zod';
import { objectIdArg } from '@utils/reg';

export default {
  createNotification: new GraphQLCreateRequest({
    model: 'notification',
    type: NotificationType,
    args: {
      content: z.string(),
      read: z.boolean(),
      courierId: objectIdArg,
      companyId: objectIdArg,
    },
    authorizationRoles: [ROLE.ALL],
  }),
};
