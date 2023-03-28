export type AnyObject = Record<string, any>;
export type AnyFunction = (...args: any) => any;

export type TupleValues<T extends any[]> = T[number];

type FirstLetter<K> = K extends `${infer A}.${string}` ? A : K;

export type AddStart<T, F> = [T] extends [never]
  ? F
  : T extends string
  ? F extends string
    ? `${T}.${F}`
    : F
  : F;

export type OmitType<T, F = never> = [F] extends [never]
  ? T
  : T extends (infer R)[]
  ? OmitType<R, F>[]
  : T extends AnyObject
  ? {
      [K in keyof T]: K extends F ? undefined : OmitType<T[K], NextPaths<F, K>>;
    }
  : T;

export type Flatten<T> = T extends (infer R)[] ? Flatten<R> : T;

export type PickValues<T, F = never> = [F] extends [never]
  ? Flatten<T>
  : T extends (infer R)[]
  ? PickValues<R, F>
  : T extends AnyObject
  ? {
      [K in keyof T]: K extends FirstLetter<F>
        ? PickValues<T[K], NextPaths<F, K>>
        : never;
    }[keyof T]
  : T;

export type SelectType<T, F = never> = T extends (infer R)[]
  ? SelectType<R, F>[]
  : T extends AnyObject
  ? {
      [K in keyof T]: K extends FirstLetter<F>
        ? SelectType<T[K], NextPaths<F, K>>
        : never;
    }
  : [F] extends [never]
  ? T
  : never;

export type Prev = [never, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, ...0[]];

export type Join<K, P> = [K] extends [never]
  ? P
  : [P] extends [never]
  ? K
  : K extends string | number
  ? P extends string | number
    ? K extends ''
      ? `${P}`
      : `${K}${'' extends P ? '' : '.'}${P}`
    : never
  : never;

export type NextPaths<T, K> = K extends string
  ? T extends `${K}.${infer R}`
    ? R
    : never
  : never;

type KeysOfType<T, F = never | undefined> = {
  [key in keyof T]: [T[key]] extends [F] ? key : never;
}[keyof T];

type Optional<T> = Partial<Pick<T, KeysOfType<T>>>;

type Required<T> = Omit<T, KeysOfType<T>>;

export type OmitNullable<T> = T extends (infer R)[]
  ? OmitNullable<R>[]
  : T extends AnyObject
  ? {
      [K in Exclude<keyof T, KeysOfType<T>>]: OmitNullable<T[K]>;
    }
  : T;

export type OptionalUndefined<T> = Optional<T> & Required<T>;

type UnionToIntersection<U> = (U extends any ? (k: U) => void : never) extends (
  k: infer I,
) => void
  ? I
  : never;

type LastOf<T> = UnionToIntersection<
  T extends any ? () => T : never
> extends () => infer R
  ? R
  : never;

type Push<T extends any[], V> = [...T, V];

export type TuplifyUnion<
  T,
  L = LastOf<T>,
  N = [T] extends [never] ? true : false,
> = true extends N ? [] : Push<TuplifyUnion<Exclude<T, L>>, L>;

export type First<T extends any[]> = T[0];

export type Rest<T extends any[]> = T extends [any, ...infer R] ? R : never;

export type Unpacked<T> = T extends (infer R)[] ? R : T;

export type Values<T> = T[keyof T];

export type PickDeep<T, K> = OmitNullable<SelectType<T, K>>;
