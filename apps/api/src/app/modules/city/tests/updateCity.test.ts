import { UPDATE_CITY_MUTATION } from '@libs/requests/city/documents';
import {
  createApolloErrorSnapshot,
  createRequest,
  testApi,
  testAuth,
} from '@utils/testSetup';

testApi(
  'Update city',
  { initialize: ['user', 'governorate'], reset: ['city'] },
  () => {
    const updateCityVariables = {
      id: 1,
      name: 'EL MENZAHhhh',
      code: '3130',
      governorateId: 1,
    };

    testAuth('Update city auth', {
      node: UPDATE_CITY_MUTATION,
      variables: updateCityVariables,
      auth: { admin: true },
    });

    it('Should return empty name', async () => {
      const request = await createRequest({
        node: UPDATE_CITY_MUTATION,
        variables: { ...updateCityVariables, name: '' },
        auth: 'admin',
      });

      expect(request.body.errors[0]).toMatchInlineSnapshot(
        createApolloErrorSnapshot({ name: expect.any(String) }),
        `
      Object {
        "extensions": Object {
          "code": "BAD_USER_INPUT",
          "name": Any<String>,
          "stacktrace": Any<Object>,
        },
        "locations": Any<Array>,
        "message": "Invalid Arguments",
        "path": Array [
          "updateCity",
        ],
      }
    `,
      );
    });

    it('Should return empty code', async () => {
      const request = await createRequest({
        node: UPDATE_CITY_MUTATION,
        variables: { ...updateCityVariables, code: '' },
        auth: 'admin',
      });

      expect(request.body.errors[0]).toMatchInlineSnapshot(
        createApolloErrorSnapshot({ code: expect.any(String) }),
        `
      Object {
        "extensions": Object {
          "code": Any<String>,
          "stacktrace": Any<Object>,
        },
        "locations": Any<Array>,
        "message": "Invalid Arguments",
        "path": Array [
          "updateCity",
        ],
      }
    `,
      );
    });
    it('Should return empty governorate', async () => {
      const request = await createRequest({
        node: UPDATE_CITY_MUTATION,
        variables: { ...updateCityVariables, governorateId: '' },
        auth: 'admin',
      });

      expect(request.body.errors[0]).toMatchInlineSnapshot(
        createApolloErrorSnapshot(),
        `
      Object {
        "extensions": Object {
          "code": "BAD_USER_INPUT",
          "governorateId": "Invalid",
          "stacktrace": Any<Object>,
        },
        "locations": Any<Array>,
        "message": "Invalid Arguments",
        "path": Array [
          "updateCity",
        ],
      }
    `,
      );
    });
    it('Should return city do not exist', async () => {
      const request = await createRequest({
        node: UPDATE_CITY_MUTATION,
        variables: { ...updateCityVariables, id: 999 },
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
        "message": "Document not found",
        "path": Array [
          "updateCity",
        ],
      }
    `,
      );
    });
  },
);
