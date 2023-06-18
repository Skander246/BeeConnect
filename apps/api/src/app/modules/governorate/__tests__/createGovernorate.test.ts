import prisma from '@libs/db/prisma';
import { CREATE_GOVERNORATE_MUTATION } from '@libs/requests/governorate/documents';
import {
  createApolloErrorSnapshot,
  createRequest,
  testApi,
  testAuth,
} from '@utils/testSetup';

testApi(
  'Create governorate',
  { initialize: ['user'], reset: ['governorate'] },
  () => {
    const createGovernorateVariables = {
      name: 'govtunis',
    };

    testAuth('Create governorate auth', {
      node: CREATE_GOVERNORATE_MUTATION,
      variables: createGovernorateVariables,
      auth: { admin: true },
    });

    it('Should return empty name', async () => {
      const request = await createRequest({
        node: CREATE_GOVERNORATE_MUTATION,
        variables: { name: '' },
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
            "createGovernorate",
          ],
        }
      `,
      );
    });
    it('Should return governorate already exist', async () => {
      const request = await createRequest({
        node: CREATE_GOVERNORATE_MUTATION,
        variables: { name: 'Tunis' },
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
          "message": "Governorate Already exist!",
          "path": Array [
            "createGovernorate",
          ],
        }
      `,
      );
    });
    it('Should create a new governorate', async () => {
      const request = await createRequest({
        node: CREATE_GOVERNORATE_MUTATION,
        variables: createGovernorateVariables,
        auth: 'admin',
      });
      const governorateID = request.body.data.createGovernorate.id;
      const governorate = await prisma.governorate.findUnique({
        where: { id: Number(governorateID) },
      });

      expect(request.body.data.createGovernorate).toMatchInlineSnapshot(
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
