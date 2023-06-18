import { GOVERNORATES_QUERY } from '@libs/requests/governorate/documents';
import { createRequest, testApi, testAuth } from '@utils/testSetup';

testApi('List governorates', { initialize: ['governorate', 'user'] }, () => {
  testAuth('List governorate auth', {
    node: GOVERNORATES_QUERY,
    auth: { admin: true, company: true, courier: true },
  });

  it('Return all governorates', async () => {
    const request = await createRequest({
      node: GOVERNORATES_QUERY,
      variables: { order: 'desc' },
      auth: 'admin',
    });
    expect(request.body.data.governorates).toMatchInlineSnapshot(
      {
        data: expect.arrayContaining([
          {
            id: expect.any(String),
            name: expect.any(String),
          },
        ]),

        count: expect.any(Number),
      },
      `
      Object {
        "count": Any<Number>,
        "data": ArrayContaining [
          Object {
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
