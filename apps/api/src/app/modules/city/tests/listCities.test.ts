import { CITIES_QUERY } from '@libs/requests/city/documents';
import { createRequest, testApi, testAuth } from '@utils/testSetup';

testApi('List cities', { initialize: ['city', 'user'] }, () => {
  testAuth('List cities auth', {
    node: CITIES_QUERY,
    variables: { variables: { perPage: 1, page: 1 } },
    auth: { admin: true, company: true, courier: true },
  });

  it('Return all cities', async () => {
    const request = await createRequest({
      node: CITIES_QUERY,
      variables: { order: 'desc' },
      auth: 'admin',
    });
    const expectedGovernorate = {
      id: expect.any(String),
      name: expect.any(String),
    };

    expect(request.body.data.cities).toMatchInlineSnapshot(
      {
        data: expect.arrayContaining([
          {
            id: expect.any(String),
            name: expect.any(String),
            code: expect.any(String),
            governorateId: expect.any(String),
            governorate: expectedGovernorate,
          },
        ]),

        count: expect.any(Number),
      },
      `
      Object {
        "count": Any<Number>,
        "data": ArrayContaining [
          Object {
            "code": Any<String>,
            "governorate": Object {
              "id": Any<String>,
              "name": Any<String>,
            },
            "governorateId": Any<String>,
            "id": Any<String>,
            "name": Any<String>,
          },
        ],
        "limit": -1,
        "offset": 0,
      }
    `,
    );
  });
});
