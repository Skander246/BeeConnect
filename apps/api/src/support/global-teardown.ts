import { registerTsProject } from 'nx/src/utils/register';
const cleanupRegisteredPaths = registerTsProject(
  __dirname,
  '../../tsconfig.json',
);

export default async function () {
  //
}

cleanupRegisteredPaths();
