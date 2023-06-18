import { CITY_QUERY } from '@libs/requests/city/documents';
import {
  createApolloErrorSnapshot,
  createRequest,
  testApi,
  testAuth,
} from '@utils/testSetup';

testApi('Get city', { initialize: ['city', 'user'] }, () => {
  const getCityVariables = {
    id: 1,
  };

  testAuth('List cities auth', {
    node: CITY_QUERY,
    variables: getCityVariables,
    auth: { admin: true, company: true, courier: true },
  });

  it('Should return City do not exist', async () => {
    const request = await createRequest({
      node: CITY_QUERY,
      variables: { ...getCityVariables, id: 999 },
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
          "city",
        ],
      }
    `,
    );
  });

  it('Should return one city', async () => {
    const request = await createRequest({
      node: CITY_QUERY,
      variables: getCityVariables,
      auth: 'admin',
    });

    const expectedGovernorate = {
      id: expect.any(String),
      name: expect.any(String),
    };
    expect(request.body.data.city).toMatchInlineSnapshot(
      {
        id: expect.any(String),
        code: expect.any(String),
        name: expect.any(String),
        governorateId: expect.any(String),
        governorate: expectedGovernorate,
      },
      `
      Object {
        "code": Any<String>,
        "governorate": Object {
          "id": Any<String>,
          "name": Any<String>,
        },
        "governorateId": Any<String>,
        "id": Any<String>,
        "name": Any<String>,
      }
    `,
    );
  });
});
