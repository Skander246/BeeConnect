import { LOGOUT_MUTATION } from '@libs/requests/auth/documents';
import {
  createRequest,
  createApolloErrorSnapshot,
  testApi,
} from '@utils/testSetup';

testApi('Logout', { initialize: ['user'], reset: ['token'] }, () => {
  it('Should return invalid token', async () => {
    const request = await createRequest({
      node: LOGOUT_MUTATION,
      variables: {
        refreshToken: 'user-invalid-refresh',
      },
      auth: 'user',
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
          "logout",
        ],
      }
    `,
    );
  });

  it('Should Not Logout', async () => {
    const request = await createRequest({
      node: LOGOUT_MUTATION,
      variables: {
        refreshToken: 'admin-refresh',
      },
    });

    expect(request.body.errors[0]).toMatchInlineSnapshot(
      createApolloErrorSnapshot(),
      `
      Object {
        "extensions": Object {
          "code": "UNAUTHENTICATED",
          "stacktrace": Any<Object>,
          "user": false,
        },
        "locations": Any<Array>,
        "message": "Accès non autorisé",
        "path": Array [
          "logout",
        ],
      }
    `,
    );
  });

  it('Should Logout admin', async () => {
    const request = await createRequest({
      node: LOGOUT_MUTATION,
      variables: {
        refreshToken: 'admin-refresh',
      },
      auth: 'admin',
    });

    expect(request.body.data.logout).toMatchInlineSnapshot(`"done"`);
  });

  it('Should Logout user', async () => {
    const request = await createRequest({
      node: LOGOUT_MUTATION,
      variables: {
        refreshToken: 'client-refresh',
      },
      auth: 'user',
    });

    expect(request.body.data.logout).toMatchInlineSnapshot(`"done"`);
  });
});
