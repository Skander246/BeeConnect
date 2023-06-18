import { LOCALITY_QUERY } from '@libs/requests/locality/documents';
import {
  createApolloErrorSnapshot,
  createRequest,
  testApi,
  testAuth,
} from '@utils/testSetup';

testApi('Get locality', { initialize: ['locality', 'user'] }, () => {
  const getLocalityVariables = {
    id: 1,
  };
  testAuth('List cities auth', {
    node: LOCALITY_QUERY,
    variables: getLocalityVariables,
    auth: { admin: true, company: true, courier: true },
  });

  it('Should return locality do not exist', async () => {
    const request = await createRequest({
      node: LOCALITY_QUERY,
      variables: { ...getLocalityVariables, id: 9999 },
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
          "locality",
        ],
      }
    `,
    );
  });

  it('Should return one locality', async () => {
    const request = await createRequest({
      node: LOCALITY_QUERY,
      variables: getLocalityVariables,
      auth: 'admin',
    });

    expect(request.body.data.locality).toMatchInlineSnapshot(
      {
        id: expect.any(String),
        name: expect.any(String),
        code: expect.any(String),
        cityId: expect.any(String),
      },
      `
      Object {
        "city": Object {
          "code": "2081",
          "governorate": Object {
            "id": "5",
            "name": "Ariana",
          },
          "governorateId": "5",
          "id": "72",
          "name": "Raoued",
        },
        "cityId": Any<String>,
        "code": Any<String>,
        "id": Any<String>,
        "name": Any<String>,
      }
    `,
    );
  });
});
