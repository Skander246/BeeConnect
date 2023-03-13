import { isPermissionGranted, PERMISSION_ACCESS } from '../permission';
describe('Permission', () => {
  const module = 'My module';

  it('Should not allow module not found', () => {
    expect(
      isPermissionGranted(
        { module, access: [PERMISSION_ACCESS.READ] },
        { module: 'Not my module', access: [PERMISSION_ACCESS.ALL] },
      ),
    ).toMatchInlineSnapshot(`false`);
  });

  it('Should not allow access not found', () => {
    expect(
      isPermissionGranted(
        { module, access: [PERMISSION_ACCESS.READ] },
        { module, access: [PERMISSION_ACCESS.WRITE] },
      ),
    ).toMatchInlineSnapshot(`false`);
  });

  it('Should allow same access', () => {
    expect(
      isPermissionGranted({ module, access: [PERMISSION_ACCESS.READ] }, [
        { module: 'Not my module', access: [PERMISSION_ACCESS.ALL] },
        { module, access: [PERMISSION_ACCESS.READ] },
      ]),
    ).toMatchInlineSnapshot(`true`);
  });

  it('Should allow all access', () => {
    expect(
      isPermissionGranted(
        { module, access: [PERMISSION_ACCESS.READ] },
        { module, access: [PERMISSION_ACCESS.ALL] },
      ),
    ).toMatchInlineSnapshot(`true`);
  });

  it('Should allow all modules', () => {
    expect(
      isPermissionGranted(
        { module, access: [PERMISSION_ACCESS.READ] },
        { module: '*', access: [PERMISSION_ACCESS.ALL] },
      ),
    ).toMatchInlineSnapshot(`true`);
  });
});
