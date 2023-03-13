import { ComponentType, forwardRef, memo, Ref } from 'react';
import {
  Control,
  ControllerRenderProps,
  FieldError,
  FieldValues,
  Path,
  useController,
} from 'react-hook-form';

import { EmotionJSX } from '@emotion/react/types/jsx-namespace';

export type InputControlProps<T extends FieldValues> = {
  control: Control<T>;
  name: Path<T>;
};

export default function makeControlledInput<P extends { error?: FieldError }>(
  Component: ComponentType<P>,
  setFieldProps: <T extends FieldValues>(
    f: ControllerRenderProps<T, Path<T>>,
  ) => Partial<P> = () => {
    return {};
  },
) {
  type Props<T extends FieldValues> = P &
    (InputControlProps<T> | { name?: string });

  const ControlledInput = forwardRef(
    <T extends FieldValues>(
      { control, name, ...props }: P & InputControlProps<T>,
      ref: Ref<unknown>,
    ) => {
      const {
        field,
        fieldState: { error },
      } = useController({ control, name });

      const { value, onChange, onBlur } = field;

      return (
        <Component
          ref={ref}
          {...(props as unknown as P)}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          {...setFieldProps(field)}
          error={error}
        />
      );
    },
  );

  const Input = forwardRef(
    <T extends FieldValues>(props: Props<T>, ref: Ref<unknown>) => {
      if ('control' in props)
        return (
          <ControlledInput
            {...(props as any)}
            name={props.name}
            control={props.control}
            ref={ref}
          />
        );

      return <Component ref={ref} {...props} />;
    },
  );

  return memo(Input) as unknown as <T extends FieldValues>(
    p: Props<T>,
  ) => EmotionJSX.Element;
}
