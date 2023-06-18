import prisma from '@libs/db/prisma';
import { UPDATE_GOVERNORATE_MUTATION } from '@libs/requests/governorate/documents';
import {
  createApolloErrorSnapshot,
  createRequest,
  testApi,
  testAuth,
} from '@utils/testSetup';

testApi(
  'Update governorate',
  { initialize: ['user'], reset: ['governorate'] },
  () => {
    const updateGovernorateVariables = {
      id: 1,
      name: 'Tunis',
    };

    testAuth('Update governorate auth', {
      node: UPDATE_GOVERNORATE_MUTATION,
      variables: updateGovernorateVariables,
      auth: { admin: true },
    });

    it('Should return empty name', async () => {
      const request = await createRequest({
        node: UPDATE_GOVERNORATE_MUTATION,
        variables: { ...updateGovernorateVariables, name: '' },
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
          "updateGovernorate",
        ],
      }
    `,
      );
    });

    it('Should update a governorate', async () => {
      const request = await createRequest({
        node: UPDATE_GOVERNORATE_MUTATION,
        variables: updateGovernorateVariables,
        auth: 'admin',
      });
      const governorateID = request.body.data.updateGovernorate.id;
      const governorate = await prisma.governorate.findUnique({
        where: { id: Number(governorateID) },
      });
      expect(request.body.data.updateGovernorate).toMatchInlineSnapshot(
        {
          id: expect.any(String),
          name: expect.any(String),
        },
        `
      Object {
        "id": Any<String>,
        "name": Any<String>,
      }
    `,
      );

      expect(governorate).toMatchInlineSnapshot(
        {
          id: expect.any(Number),
          name: expect.any(String),
          createdAt: expect.any(Date),
          updatedAt: expect.any(Date),
        },
        `
      Object {
        "createdAt": Any<Date>,
        "id": Any<Number>,
        "name": Any<String>,
        "updatedAt": Any<Date>,
      }
    `,
      );
    });
  },
);
