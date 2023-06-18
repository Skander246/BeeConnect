export enum ROLE {
  ALL = '*',
  ADMIN = 'ADMIN',
  USER = 'USER',
  COMPANY = 'COMPANY',
  COURIER = 'COURIER',
}

const privileges: { [K in ROLE]?: ROLE[] } = {
  [ROLE.ALL]: Object.values(ROLE) as ROLE[],
};

function isValidROLE(role: ROLE, user?: { role: string }) {
  return (
    role === user?.role ||
    Boolean(privileges[role]?.find((r) => r === user?.role))
  );
}

export function isUserAuthenticated(
  user?: { role: string },
  role: ROLE[] = [],
) {
  if (!user && role.length) return false;
  if (role.length && !role.find((r) => isValidROLE(r, user))) return false;
  return true;
}
