import { GOVERNORATE_QUERY } from '@libs/requests/governorate/documents';
import {
  createApolloErrorSnapshot,
  createRequest,
  testApi,
  testAuth,
} from '@utils/testSetup';

testApi('Get governorate', { initialize: ['governorate', 'user'] }, () => {
  const getGovernorateVariables = {
    id: 1,
  };

  testAuth('Get governorate auth', {
    node: GOVERNORATE_QUERY,
    variables: getGovernorateVariables,
    auth: { admin: true, company: true, courier: true },
  });

  it('Should return Governorate do not exist', async () => {
    const request = await createRequest({
      node: GOVERNORATE_QUERY,
      variables: { ...getGovernorateVariables, id: 225 },
      auth: 'admin',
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
        "message": "Le document est introuvable",
        "path": Array [
          "governorate",
        ],
      }
    `,
    );
  });

  it('Should get governorate', async () => {
    const request = await createRequest({
      node: GOVERNORATE_QUERY,
      variables: { ...getGovernorateVariables, id: 1 },
      auth: 'admin',
    });

    expect(request.body.data.governorate).toMatchInlineSnapshot(`
      Object {
        "id": "1",
        "name": "Tunis",
      }
    `);
  });
});
