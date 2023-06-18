import { UPDATE_COMPANY_MUTATION } from '@libs/requests/company/documents';
import { createRequest, testApi, testAuth } from '@utils/testSetup';

testApi('Update company', { initialize: ['user'], reset: ['company'] }, () => {
  const variables = {
    id: '1',
    phoneNumber: '12345678',
    name: 'name',
    commercialName: 'commercialName',
  };

  testAuth('Update Company auth', {
    node: UPDATE_COMPANY_MUTATION,
    variables,
    auth: { admin: true, courier: true },
  });

  it('Should return updated', async () => {
    const request = await createRequest({
      node: UPDATE_COMPANY_MUTATION,
      variables: { ...variables },
      auth: 'admin',
    });

    expect(request.body.data.updateCompany).toMatchInlineSnapshot(
      {
        commercialName: expect.any(String),
        id: expect.any(String),
        name: expect.any(String),
        phoneNumber: expect.any(String),
        user: expect.any(Object),
      },
      `
      Object {
        "commercialName": Any<String>,
        "id": Any<String>,
        "name": Any<String>,
        "phoneNumber": Any<String>,
        "user": Any<Object>,
        "userId": "1",
      }
    `,
    );
  });
});
