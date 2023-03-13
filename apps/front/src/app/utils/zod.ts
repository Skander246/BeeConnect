import { z } from 'zod';

const NumberReg = /\d+/;

export const ZodStringToNumber = z
  .number()
  .or(z.string().regex(NumberReg).transform(Number))
  .refine((n) => n >= 0);
