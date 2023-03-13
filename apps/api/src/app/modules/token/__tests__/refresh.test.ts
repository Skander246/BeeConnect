import { REFRESH_MUTATION } from '@libs/requests/token/documents';
import {
  createRequest,
  getUser,
  createApolloErrorSnapshot,
  testApi,
} from '@utils/testSetup';

testApi('Refresh', { initialize: ['user', 'token'], reset: ['token'] }, () => {
  const userID = getUser('user')?.id;
  const adminID = getUser('admin')?.id;
  it('Should return invalid token', async () => {
    const request = await createRequest({
      node: REFRESH_MUTATION,
      variables: {
        refreshToken: 'user-invalid-refresh',
        user: userID,
      },
    });

    expect(request.body.errors[0]).toMatchInlineSnapshot(
      createApolloErrorSnapshot(),
      `
      Object {
        "extensions": Object {
          "code": "BAD_USER_INPUT",
          "stacktrace": Any<Object>,
          "token": 1,
        },
        "locations": Any<Array>,
        "message": "Invalid token",
        "path": Array [
          "refresh",
        ],
      }
    `,
    );
  });

  it('Should Authenticate user', async () => {
    const request = await createRequest({
      node: REFRESH_MUTATION,
      variables: {
        refreshToken: 'client-refresh',
        user: userID,
      },
    });

    expect(request.body.data.refresh).toMatchInlineSnapshot(
      {
        token: {
          accessToken: expect.any(String),
          refreshToken: expect.any(String),
          expiresIn: expect.any(String),
        },

        user: {
          id: expect.any(String),
          email: expect.any(String),
          role: expect.any(String),
          username: expect.any(String),
        },
      },
      `
      Object {
        "token": Object {
          "accessToken": Any<String>,
          "expiresIn": Any<String>,
          "refreshToken": Any<String>,
          "tokenType": "Bearer",
        },
        "user": Object {
          "email": Any<String>,
          "id": Any<String>,
          "isActive": true,
          "role": Any<String>,
          "username": Any<String>,
        },
      }
    `,
    );
  });

  it('Should Authenticate admin', async () => {
    const request = await createRequest({
      node: REFRESH_MUTATION,
      variables: {
        refreshToken: 'admin-refresh',
        user: adminID,
      },
    });

    expect(request.body.data.refresh).toMatchInlineSnapshot(
      {
        token: {
          accessToken: expect.any(String),
          refreshToken: expect.any(String),
          expiresIn: expect.any(String),
        },

        user: { id: expect.any(String), email: expect.any(String) },
      },
      `
      Object {
        "token": Object {
          "accessToken": Any<String>,
          "expiresIn": Any<String>,
          "refreshToken": Any<String>,
          "tokenType": "Bearer",
        },
        "user": Object {
          "email": Any<String>,
          "id": Any<String>,
          "isActive": true,
          "role": "ADMIN",
          "username": "admin",
        },
      }
    `,
    );
  });

  it('Should only work once', async () => {
    await createRequest({
      node: REFRESH_MUTATION,
      variables: {
        refreshToken: 'user-refresh',
        user: userID,
      },
    });

    const request = await createRequest({
      node: REFRESH_MUTATION,
      variables: {
        refreshToken: 'user-refresh',
        user: userID,
      },
    });

    expect(request.body.errors[0]).toMatchInlineSnapshot(
      createApolloErrorSnapshot(),
      `
      Object {
        "extensions": Object {
          "code": "BAD_USER_INPUT",
          "stacktrace": Any<Object>,
          "token": 1,
        },
        "locations": Any<Array>,
        "message": "Invalid token",
        "path": Array [
          "refresh",
        ],
      }
    `,
    );
  });
});
