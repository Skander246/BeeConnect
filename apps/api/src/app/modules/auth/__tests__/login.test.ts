import { LOGIN_MUTATION } from '@libs/requests/auth/documents';
import {
  createRequest,
  createApolloErrorSnapshot,
  testApi,
} from '@utils/testSetup';

testApi('Login', { initialize: ['user'] }, () => {
  it('Should return invalid credentials', async () => {
    const request = await createRequest({
      node: LOGIN_MUTATION,
      variables: {
        username: 'admin@admin.com',
        password: 'Test12&',
      },
    });

    expect(request.body.errors[0]).toMatchInlineSnapshot(
      createApolloErrorSnapshot(),
      `
      Object {
        "extensions": Object {
          "code": "BAD_USER_INPUT",
          "stacktrace": Any<Object>,
        },
        "locations": Any<Array>,
        "message": "LOGIN.INCORRECT",
        "path": Array [
          "login",
        ],
      }
    `,
    );
  });

  it('Should return invalid password', async () => {
    const request = await createRequest({
      node: LOGIN_MUTATION,
      variables: {
        username: 'admin@admin.com',
        password: 'Te',
      },
    });

    expect(request.body.errors[0]).toMatchInlineSnapshot(
      createApolloErrorSnapshot({ password: expect.any(String) }),
      `
          Object {
            "extensions": Object {
              "code": "BAD_USER_INPUT",
              "password": Any<String>,
              "stacktrace": Any<Object>,
            },
            "locations": Any<Array>,
            "message": "Invalid Arguments",
            "path": Array [
              "login",
            ],
          }
      `,
    );
  });

  it('Should Authenticate admin', async () => {
    const request = await createRequest({
      node: LOGIN_MUTATION,
      variables: {
        username: 'admin@admin.com',
        password: 'Test123&',
      },
    });

    expect(request.body.data.login.user).toMatchInlineSnapshot(
      {
        id: expect.any(String),
        email: expect.any(String),
        isActive: expect.any(Boolean),
        username: expect.any(String),
      },
      `
      Object {
        "email": Any<String>,
        "id": Any<String>,
        "isActive": Any<Boolean>,
        "role": "ADMIN",
        "username": Any<String>,
      }
    `,
    );

    expect(request.body.data.login.token).toMatchInlineSnapshot(
      {
        accessToken: expect.any(String),
        expiresIn: expect.any(String),
        refreshToken: expect.any(String),
        tokenType: expect.any(String),
      },
      `
          Object {
            "accessToken": Any<String>,
            "expiresIn": Any<String>,
            "refreshToken": Any<String>,
            "tokenType": Any<String>,
          }
      `,
    );
  });
});
