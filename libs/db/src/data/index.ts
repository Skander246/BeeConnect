import fs from 'fs';
import { lowerFirst } from 'lodash';
import path from 'path';

import { Prisma } from '@prisma/client';

const dirs = fs.readdirSync(__dirname);

const isDev = process.env.NODE_ENV !== 'production';

const isAllowed = (file: string) => {
  if (!isDev && file.indexOf('.dev') !== -1) return false;
  if (isDev && file.indexOf('.prod') !== -1) return false;
  return true;
};

function getFixtures(file: string): any[] {
  const stat = fs.statSync(file);

  if (stat.isDirectory()) {
    const children = fs.readdirSync(file);

    return children.map((child) => getFixtures(path.join(file, child))).flat();
  }

  if (isAllowed(file)) {
    // eslint-disable-next-line
    const content = require(file);

    return content.default || content;
  }

  return [];
}

export default Object.fromEntries(
  Prisma.dmmf.datamodel.models.map((model) => {
    const name = lowerFirst(model.name);
    return [
      name,
      dirs
        .filter((d) => d === name || d.startsWith(`${name}.`))
        .map((f) => getFixtures(path.join(__dirname, f)))
        .flat(),
    ];
  }),
);
