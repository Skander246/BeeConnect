import { GraphQLResolveInfo } from 'graphql';

export function Pre() {
  return function (_target: any, _propertyKey: string, descriptor: any) {
    const fn = descriptor.value;
    descriptor.value = async function (
      args: any,
      req: any,
      info: GraphQLResolveInfo,
    ) {
      const callback = this.options.pre;
      let data = args;
      if (callback) {
        data = await callback(args, req);
      }

      return fn.apply(this, [data, req, info]);
    };
  };
}
