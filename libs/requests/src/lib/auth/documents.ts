import { z } from 'zod';

import { Document } from '@libs/graphql';

import { AUTH_FRAGMENT } from './types';
import { USER_FRAGMENT } from '../user/types';

export const IS_VALID_TOKEN_QUERY = new Document({
  operationName: 'isValidToken',
  schema: z.boolean(),
  operationType: 'query',
  variables: {
    user: { type: z.string(), name: 'ID' },
    tokenType: { type: z.string() },
    token: { type: z.string() },
  },
});

export const LOGIN_MUTATION = new Document({
  operationName: 'login',
  schema: AUTH_FRAGMENT,
  operationType: 'mutation',
  variables: {
    username: { type: z.string() },
    password: { type: z.string() },
  },
});

export const REGISTER_MUTATION = new Document({
  operationName: 'register',
  schema: USER_FRAGMENT,
  operationType: 'mutation',
  variables: {
    id: { type: z.string(), name: 'ID' },
    password: { type: z.string() },
    username: { type: z.string() },
    token: { type: z.string() },
  },
});

export const REGISTER_COMPANY_MUTATION = new Document({
  operationName: 'registerCompany',
  schema: AUTH_FRAGMENT,
  operationType: 'mutation',
  variables: {
    password: { type: z.string() },
    email: { type: z.string() },
    username: { type: z.string() },
    phoneNumber: { type: z.string() },
    name: { type: z.string() },
    commercialName: { type: z.string().optional() },
  },
});

export const REGISTER_COURIER_MUTATION = new Document({
  operationName: 'registerCourier',
  schema: AUTH_FRAGMENT,
  operationType: 'mutation',
  variables: {
    password: { type: z.string() },
    email: { type: z.string() },
    username: { type: z.string() },
    phoneNumber: { type: z.string() },
    firstName: { type: z.string() },
    lastName: { type: z.string() },
    workingHoursStart: { type: z.string().optional() },
    workingHoursEnd: { type: z.string().optional() },
    workingDays: { type: z.array(z.string()).optional() },
    disponibility: { type: z.boolean().optional() },
  },
});

export const LOGOUT_MUTATION = new Document({
  operationName: 'logout',
  schema: z.string(),
  operationType: 'mutation',
  variables: {
    refreshToken: { type: z.string() },
  },
});
