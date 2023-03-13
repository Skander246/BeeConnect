import { GraphQLError, GraphQLResolveInfo } from 'graphql';

import { ApolloServerErrorCode } from '@apollo/server/errors';
import { isDev } from '@config/vars';
import { Prisma } from '@prisma/client';
import { UserInputError } from '@utils/errors';

function upperCase(str: string) {
  let split = [] as string[];
  if (str.includes('_')) {
    split = str.split('_');
  } else {
    split = str.split(/(?=[A-Z])/);
  }

  return split.map((s) => s.toUpperCase()).join('_');
}

export function DbError() {
  return function (_target: any, _propertyKey: string, descriptor: any) {
    const fn = descriptor.value;
    descriptor.value = async function (
      args: any,
      request: any,
      info: GraphQLResolveInfo,
    ) {
      try {
        const result = await fn.call(this, args, request, info);
        return result;
      } catch (e) {
        if (this.model) {
          if (e instanceof Prisma.PrismaClientKnownRequestError) {
            if (e.code === 'P2002') {
              throw new UserInputError(
                `${upperCase(this.model)}_UNIQUE_${(e.meta as any).target
                  .map((c: any) => upperCase(c))
                  .join('_')}`,
              );
            }

            if (e.code === 'P2003') {
              throw new UserInputError(
                `${upperCase(this.model)}_${upperCase(
                  (e.meta as any).field_name.split(' ')[0],
                )}_NOT_FOUND`,
              );
            }

            if (e.code === 'P2018') {
              const match = (e.meta?.details as string).match(/'([\s\S]*?)'/);

              if (match) {
                throw new UserInputError(`${upperCase(match[1])}_NOT_FOUND`);
              }
            }
          }
        }

        if (e instanceof GraphQLError) throw e;

        console.log(e);
        throw new GraphQLError(
          ApolloServerErrorCode.INTERNAL_SERVER_ERROR,
          isDev
            ? {
                extensions: { error: e },
              }
            : undefined,
        );
      }
    };
  };
}
