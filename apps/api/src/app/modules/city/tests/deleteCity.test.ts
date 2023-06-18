import { DELETE_CITY_MUTATION } from '@libs/requests/city/documents';
import {
  createApolloErrorSnapshot,
  createRequest,
  testApi,
  testAuth,
} from '@utils/testSetup';

testApi(
  'Delete city',
  { initialize: ['user', 'governorate'], reset: ['city'] },
  () => {
    testAuth('Delete city auth', {
      node: DELETE_CITY_MUTATION,
      variables: { id: 1 },
      auth: { admin: true },
    });

    it('Should return City do not exist', async () => {
      const request = await createRequest({
        node: DELETE_CITY_MUTATION,
        variables: { id: 999 },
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
        "message": "Le document 999 est introuvable",
        "path": Array [
          "deleteCity",
        ],
      }
    `,
      );
    });
    it('Should Return deleted City', async () => {
      const request = await createRequest({
        node: DELETE_CITY_MUTATION,
        variables: { id: 1 },
        auth: 'admin',
      });

      expect(request.body.data.deleteCity).toMatchInlineSnapshot(`"deleted"`);
    });
  },
);
