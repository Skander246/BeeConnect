export enum PERMISSION_ACCESS {
  ALL = 'ALL',
  READ = 'READ',
  WRITE = 'WRITE',
  DELETE = 'DELETE',
}

export interface Permission {
  module: string;
  access: PERMISSION_ACCESS[];
}

function isPermissionValid(permission: Permission, userPermission: Permission) {
  if (
    userPermission.module === '*' ||
    permission.module === userPermission.module
  ) {
    return permission.access.some((access) => {
      return userPermission.access.some(
        (userAccess) =>
          userAccess === PERMISSION_ACCESS.ALL || userAccess === access,
      );
    });
  }

  return false;
}

export function isPermissionGranted(
  permission: Permission,
  userPermissions: Permission[] | Permission,
) {
  if (Array.isArray(userPermissions)) {
    return userPermissions.some((p) => isPermissionValid(permission, p));
  }

  return isPermissionValid(permission, userPermissions);
}
