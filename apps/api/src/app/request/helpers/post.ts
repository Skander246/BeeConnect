import { GraphQLResolveInfo } from 'graphql';

export function Post() {
  return function (_target: any, _propertyKey: string, descriptor: any) {
    const fn = descriptor.value;
    descriptor.value = async function (
      args: any,
      request: any,
      info: GraphQLResolveInfo,
    ) {
      const result = await fn.apply(this, [args, request, info]);

      if (this.post) {
        return this.post({ result, args, request, info });
      }

      return result;
    };
  };
}
