import { LOCALITIES_QUERY } from '@libs/requests/locality/documents';
import { createRequest, testApi, testAuth } from '@utils/testSetup';

testApi('List localities', { initialize: ['locality', 'user'] }, () => {
  testAuth('List localities auth', {
    node: LOCALITIES_QUERY,
    variables: { variables: { perPage: 1, page: 1 } },
    auth: { admin: true, company: true, courier: true },
  });

  it('Return all localities', async () => {
    const request = await createRequest({
      node: LOCALITIES_QUERY,
      variables: { order: 'desc' },
      auth: 'admin',
    });

    expect(request.body.data.localities).toMatchInlineSnapshot(
      {
        data: expect.arrayContaining([
          expect.objectContaining({
            id: expect.any(String),
            name: expect.any(String),
          }),
        ]),

        count: expect.any(Number),
      },
      `
      Object {
        "count": Any<Number>,
        "data": ArrayContaining [
          ObjectContaining {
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
