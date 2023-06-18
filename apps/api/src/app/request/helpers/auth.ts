import { Request } from 'express';
import { GraphQLResolveInfo } from 'graphql';

import { isUserAuthenticated } from '@libs/auth';
import { User } from '@prisma/client';
import { ForbiddenError } from '@utils/errors';

export interface LocalRequest extends Omit<Request, 'user'> {
  user: User;
}

export function Auth() {
  return function (_target: any, _propertyKey: string, descriptor: any) {
    const fn = descriptor.value;
    descriptor.value = function (
      args: any,
      req: LocalRequest,
      info: GraphQLResolveInfo,
    ) {
      const authorizationRoles = this.options.authorizationRoles;
      console.log(req.user?.role);

      if (!isUserAuthenticated(req.user, authorizationRoles)) {
        throw new ForbiddenError('Accès non autorisé', { user: false });
      }

      return fn.apply(this, [args, req, info]);
    };
  };
}
