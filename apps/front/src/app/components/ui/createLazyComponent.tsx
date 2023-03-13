import { Suspense, lazy, ComponentType, ComponentProps } from 'react';

export default function <T extends ComponentType<any>>(
  path: () => Promise<{ default: T }>,
) {
  const Component = lazy(path);

  return function (props: ComponentProps<T>) {
    return (
      <Suspense fallback={<div>Loading ...</div>}>
        <Component {...props} />
      </Suspense>
    );
  };
}
