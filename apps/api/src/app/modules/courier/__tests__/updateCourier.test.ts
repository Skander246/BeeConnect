import prisma from '@libs/db/prisma';
import { UPDATE_COURIER_MUTATION } from '@libs/requests/courier/documents';
import { createRequest, testApi, testAuth } from '@utils/testSetup';

testApi(
  'Update courier',
  { initialize: ['user', 'courier'], reset: ['courier'] },
  () => {
    const variables = {
      id: '1',
      phoneNumber: '12345678',
      firstName: 'name1',
      lastName: 'lastname1',
    };

    testAuth('Update Courier auth', {
      node: UPDATE_COURIER_MUTATION,
      variables,
      auth: { admin: true, courier: true },
    });

    it('Should return updated', async () => {
      const request = await createRequest({
        node: UPDATE_COURIER_MUTATION,
        variables: { ...variables },
        auth: 'admin',
      });

      const courierID = request.body.data.updateCourier.id;
      const courier = await prisma.courier.findUnique({
        where: { id: Number(courierID) },
      });
      expect(request.body.data.updateCourier).toMatchInlineSnapshot(
        {
          id: expect.any(String),
          phoneNumber: expect.any(String),
          firstName: expect.any(String),
          lastName: expect.any(String),
        },
        `
        Object {
          "firstName": Any<String>,
          "id": Any<String>,
          "lastName": Any<String>,
          "phoneNumber": Any<String>,
          "user": Object {
            "email": "courier@courier.com",
            "id": "5",
            "isActive": true,
            "role": "COURIER",
            "username": "courierbee",
          },
          "userId": "5",
        }
      `,
      );

      expect(courier).toMatchInlineSnapshot(
        {
          id: expect.any(Number),
          phoneNumber: expect.any(String),
          firstName: expect.any(String),
          lastName: expect.any(String),
          createdAt: expect.any(Date),
          updatedAt: expect.any(Date),
        },
        `
        Object {
          "createdAt": Any<Date>,
          "disponibility": true,
          "firstName": Any<String>,
          "id": Any<Number>,
          "lastName": Any<String>,
          "phoneNumber": Any<String>,
          "updatedAt": Any<Date>,
          "userId": 5,
          "zoneId": null,
        }
      `,
      );
    });
  },
);
