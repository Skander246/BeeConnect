import { Server } from 'http';
import jwt from 'jsonwebtoken';
import upperFirst from 'lodash/upperFirst';
import supertest from 'supertest';

import getServer from '@config/apollo';
import { accessSecret } from '@config/vars';
import {
  expect,
  test,
  describe,
  beforeAll,
  beforeEach,
  afterAll,
} from '@jest/globals';
import { ROLE } from '@libs/auth';
import TestDB from '@libs/db/TestDB';
import { PrismaModels } from '@libs/db/types';
import users from '@libs/db/user.dev';
import { Document } from '@libs/graphql';

export class ApolloTestServer {
  private static server: Server | null;

  static async getServer() {
    if (!this.server) this.server = await getServer();
    return this.server;
  }

  static async close() {
    await new Promise<void>((resolve) => {
      if (this.server) {
        this.server.close(() => {
          this.server = null;
          resolve();
        });
      }
      resolve();
    });
  }
}

export function createToken(id: string | number) {
  return jwt.sign({ sub: id }, accessSecret);
}

export function getUser(role: 'admin' | 'user') {
  if (role === 'admin') return users.find((user) => user.role === ROLE.ADMIN);

  return users.find((user) => user.role === ROLE.USER);
}

const getToken = (role: 'admin' | 'user') => {
  const user = getUser(role);
  if (!user) return '';
  return createToken(user.id);
};

export const createRequest = async (data: {
  node: Document<any, any>;
  variables?: any;
  auth?: 'admin' | 'user';
  token?: string;
  fields?: string[];
}) => {
  const server = await ApolloTestServer.getServer();
  const request = supertest(server)
    .post('/graphql')
    .send({
      query: data.node.doc(data.fields),
      variables: data.variables,
    });

  let token = data.token;

  if (!token && data.auth) {
    token = getToken(data.auth);
  }

  if (token) {
    request.set({
      Authorization: `Bearer ${token}`,
    });
  }

  return request;
};

export function createApolloErrorSnapshot(
  errors: Record<string, any> = {},
  keepMessage = true,
) {
  const snapshotObj = {
    extensions: { stacktrace: expect.any(Object), ...errors },
    locations: expect.any(Array),
  } as any;

  if (!keepMessage) {
    snapshotObj.message = expect.any(String);
  }

  return snapshotObj;
}

export function testAuth(
  description: string,
  {
    node,
    variables,
    fields,
    auth = {},
  }: {
    node: Document<any, any>;
    fields?: string[];
    variables?: any;
    auth?: Partial<Record<'admin' | 'company' | 'client' | 'public', boolean>>;
  },
) {
  const authConfig = {
    admin: false,
    company: false,
    client: false,
    public: false,
    ...auth,
  };

  describe(description, () => {
    Object.entries(authConfig).forEach(([role, isAuthenticated]) => {
      test(`${upperFirst(role)} Should ${
        !isAuthenticated ? 'not ' : ''
      }have access`, async () => {
        let auth: 'admin' | 'user' | undefined;

        if (role !== 'public') {
          auth = role as any;
        }

        const request = await createRequest({
          node,
          variables,
          auth,
          fields,
        });

        const fn = !isAuthenticated ? 'toBeTruthy' : 'toBeFalsy';

        expect(request.body.errors)[fn]();
      });
    });
  });
}

export function testApi(
  description: string,
  {
    initialize = [],
    reset = [],
  }: { initialize?: PrismaModels[]; reset?: PrismaModels[] },
  blockFn: () => void,
) {
  describe(description, () => {
    const database = new TestDB();

    beforeAll(async () => {
      await database.connect();
      if (initialize.length) {
        await database.initialize(...initialize);
      }
    });

    beforeEach(async () => {
      if (reset.length) {
        await database.reset(...reset);
      }
    });

    afterAll(async () => {
      await ApolloTestServer.close();
      await database.close();
    });

    blockFn();
  });
}
