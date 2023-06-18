import prisma from '@libs/db/prisma';
import { CREATE_CITY_MUTATION } from '@libs/requests/city/documents';
import {
  createApolloErrorSnapshot,
  createRequest,
  testApi,
  testAuth,
} from '@utils/testSetup';

testApi(
  'Create city',
  { initialize: ['governorate', 'user'], reset: ['city'] },
  () => {
    const createCityVariables = {
      name: 'govtunis',
      code: '221329',
      governorateId: 1,
    };

    testAuth('Create city auth', {
      node: CREATE_CITY_MUTATION,
      variables: createCityVariables,
      auth: { admin: true },
    });

    it('Should return empty name', async () => {
      const request = await createRequest({
        node: CREATE_CITY_MUTATION,
        variables: { ...createCityVariables, name: '' },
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
          "createCity",
        ],
      }
    `,
      );
    });
    it('Should return empty code', async () => {
      const request = await createRequest({
        node: CREATE_CITY_MUTATION,
        variables: { ...createCityVariables, code: '' },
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
          "createCity",
        ],
      }
    `,
      );
    });
    it('Should return empty governorate', async () => {
      const request = await createRequest({
        node: CREATE_CITY_MUTATION,
        variables: { ...createCityVariables, governorateId: '' },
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
          "createCity",
        ],
      }
    `,
      );
    });

    it('Should return governorate not found', async () => {
      const request = await createRequest({
        node: CREATE_CITY_MUTATION,
        variables: { ...createCityVariables, governorateId: 100 },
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
        "message": "CITY_CITY_GOVERNORATEID_FKEY_NOT_FOUND",
        "path": Array [
          "createCity",
        ],
      }
    `,
      );
    });

    it('Should return city already exist', async () => {
      const request = await createRequest({
        node: CREATE_CITY_MUTATION,
        variables: { ...createCityVariables, name: 'EZZOUHOUR' },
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
        "message": "CITY_UNIQUE_NAME",
        "path": Array [
          "createCity",
        ],
      }
    `,
      );
    });

    it('Should create a new city', async () => {
      const request = await createRequest({
        node: CREATE_CITY_MUTATION,
        variables: createCityVariables,
        auth: 'admin',
      });

      const cityID = request.body.data.createCity.id;

      const city = await prisma.city.findUnique({
        where: { id: Number(cityID) },
      });

      const expectedGovernorate = {
        id: expect.any(String),
        name: expect.any(String),
      };

      expect(request.body.data.createCity).toMatchInlineSnapshot(
        {
          id: expect.any(String),
          name: expect.any(String),
          code: expect.any(String),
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

      expect(city).toMatchInlineSnapshot(
        {
          id: expect.any(Number),
          name: expect.any(String),
          code: expect.any(String),
          governorateId: expect.any(Number),
          createdAt: expect.any(Date),
          updatedAt: expect.any(Date),
        },
        `
      Object {
        "code": Any<String>,
        "createdAt": Any<Date>,
        "governorateId": Any<Number>,
        "id": Any<Number>,
        "name": Any<String>,
        "updatedAt": Any<Date>,
      }
    `,
      );
    });
  },
);
