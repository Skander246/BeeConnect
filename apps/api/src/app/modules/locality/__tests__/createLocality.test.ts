import prisma from '@libs/db/prisma';
import { CREATE_LOCALITY_MUTATION } from '@libs/requests/locality/documents';
import {
  createApolloErrorSnapshot,
  createRequest,
  testApi,
} from '@utils/testSetup';

testApi(
  'Create locality',
  { initialize: ['user', 'city'], reset: ['locality'] },
  () => {
    const createLocalityVariables = {
      name: 'localityGrombalia',
      code: '22139',
      cityId: 1,
    };

    it('Should return empty name', async () => {
      const request = await createRequest({
        node: CREATE_LOCALITY_MUTATION,
        variables: { ...createLocalityVariables, name: '' },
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
            "createLocality",
          ],
        }
      `,
      );
    });
    it('Should return empty code', async () => {
      const request = await createRequest({
        node: CREATE_LOCALITY_MUTATION,
        variables: { ...createLocalityVariables, code: '' },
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
            "createLocality",
          ],
        }
      `,
      );
    });
    it('Should return empty city', async () => {
      const request = await createRequest({
        node: CREATE_LOCALITY_MUTATION,
        variables: { ...createLocalityVariables, cityId: '' },
        auth: 'admin',
      });

      expect(request.body.errors[0]).toMatchInlineSnapshot(
        createApolloErrorSnapshot(),
        `
        Object {
          "extensions": Object {
            "cityId": "Invalid",
            "code": "BAD_USER_INPUT",
            "stacktrace": Any<Object>,
          },
          "locations": Any<Array>,
          "message": "Invalid Arguments",
          "path": Array [
            "createLocality",
          ],
        }
      `,
      );
    });

    it('Should create a new locality', async () => {
      const request = await createRequest({
        node: CREATE_LOCALITY_MUTATION,
        variables: createLocalityVariables,
        auth: 'admin',
      });

      const localityID = request.body.data.createLocality.id;

      const city = await prisma.locality.findUnique({
        where: { id: Number(localityID) },
      });

      expect(request.body.data.createLocality).toMatchInlineSnapshot(
        {
          id: expect.any(String),
          name: expect.any(String),
          code: expect.any(String),
          cityId: expect.any(String),
        },
        `
        Object {
          "city": Object {
            "code": "1082",
            "governorate": Object {
              "id": "1",
              "name": "Tunis",
            },
            "governorateId": "1",
            "id": "1",
            "name": "EL MENZAH",
          },
          "cityId": Any<String>,
          "code": Any<String>,
          "id": Any<String>,
          "name": Any<String>,
        }
      `,
      );

      expect(city).toMatchInlineSnapshot(
        {
          id: expect.any(Number),
          name: expect.any(String),
          code: expect.any(String),
          cityId: expect.any(Number),
          createdAt: expect.any(Date),
          updatedAt: expect.any(Date),
        },
        `
        Object {
          "cityId": Any<Number>,
          "code": Any<String>,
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
