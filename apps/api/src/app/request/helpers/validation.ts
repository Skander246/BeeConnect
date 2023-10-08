import { GraphQLResolveInfo } from 'graphql';
import {
  ZodObject,
  ZodError,
  ZodSchema,
  ZodEffects,
  ZodNumber,
  ZodOptional,
} from 'zod';

import { UserInputError } from '@utils/errors';

function fixCoerce(args: any, schema: ZodSchema) {
  if (schema instanceof ZodEffects) {
    return fixCoerce(args, schema.innerType());
  }

  if (schema instanceof ZodOptional) {
    return fixCoerce(args, schema._def.innerType);
  }

  if (args && schema instanceof ZodObject) {
    const result = {} as Record<string, any>;
    Object.entries(args).forEach(([key, value]: [string, any]) => {
      result[key] = fixCoerce(value, schema.shape[key]);
    });
    return result;
  }

  if (schema instanceof ZodNumber) {
    if (schema.description === 'id' && args === 0) return undefined;
  }

  return args;
}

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
        let nextArgs = args;

        if (schema) {
          nextArgs = fixCoerce(
            await schema.passthrough().parseAsync(args),
            schema,
          );
        }

        return fn.apply(this, [nextArgs, req, info]);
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
