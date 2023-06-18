import { DELETE_GOVERNORATE_MUTATION } from '@libs/requests/governorate/documents';
import {
  testAuth,
  createApolloErrorSnapshot,
  createRequest,
  testApi,
} from '@utils/testSetup';

testApi(
  'Delete governorate',
  { initialize: ['user'], reset: ['governorate'] },
  () => {
    const deleteGovernorateVariables = {
      id: 1,
    };

    testAuth('Delete governorate auth', {
      node: DELETE_GOVERNORATE_MUTATION,
      variables: deleteGovernorateVariables,
      auth: { admin: true },
    });

    it('Should return governorate not found', async () => {
      const request = await createRequest({
        node: DELETE_GOVERNORATE_MUTATION,
        variables: {
          id: 26,
        },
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
          "message": "Le document 26 est introuvable",
          "path": Array [
            "deleteGovernorate",
          ],
        }
      `,
      );
    });
    it('Should delete a Governorate ', async () => {
      const request = await createRequest({
        node: DELETE_GOVERNORATE_MUTATION,
        variables: { id: 24 },
        auth: 'admin',
      });

      expect(request.body.data.deleteGovernorate).toMatchInlineSnapshot(
        `"deleted"`,
      );
    });
  },
);
