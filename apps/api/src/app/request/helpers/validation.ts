import { GraphQLResolveInfo } from 'graphql';
import { ZodObject, ZodError } from 'zod';

import { UserInputError } from '@utils/errors';

export function Validation() {
  return function (_target: any, _propertyKey: string, descriptor: any) {
    const fn = descriptor.value;
    descriptor.value = async function (
      args: any,
      req: any,
      info: GraphQLResolveInfo,
    ) {
      try {
        const schema: ZodObject<any> = this.validation;

        if (schema) {
          await schema.parseAsync(args);
        }

        return fn.apply(this, [args, req, info]);
      } catch (e: any) {
        throw new UserInputError(
          'Invalid Arguments',
          Object.fromEntries(
            (e as ZodError).issues.map((issue) => [issue.path, issue.message]),
          ),
        );
      }
    };
  };
}
