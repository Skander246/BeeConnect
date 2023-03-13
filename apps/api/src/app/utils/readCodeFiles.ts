import fs from 'fs';
import path from 'path';

export function handleFiles(
  entry: string,
  callback: (file: string, parent: string[]) => void,
  validation?: (folder: string) => boolean,
  parent = [] as string[],
): void {
  if (entry.endsWith('__tests__')) return;

  const stats = fs.statSync(entry);

  if (!stats.isDirectory()) {
    if (validation && !validation(entry)) return;
    return callback(entry, parent);
  }

  fs.readdirSync(entry).forEach((file) => {
    const isValid = validation && validation(file);

    handleFiles(
      path.join(entry, file),
      callback,
      !isValid ? validation : undefined,
      [...parent, file],
    );
  });
}

export default function readCodeFiles(entry: string, type: string) {
  let fields: any;

  handleFiles(
    entry,
    (file) => {
      // eslint-disable-next-line @typescript-eslint/no-var-requires
      const child = require(file);
      const field = child.default || child;

      if (field) {
        if (typeof field !== 'object')
          throw new Error(
            `export from ${file} must be an object but found ${typeof field}`,
          );
        if (!fields) {
          fields = Array.isArray(field) ? [] : {};
        }
        if (Array.isArray(field)) {
          fields = [...fields, ...field];
        } else fields = { ...fields, ...field };
      }
    },
    (file) => {
      if (file === type) return true;
      return !!file.match(new RegExp(`${type}.(json|ts|js)$`));
    },
  );

  return fields;
}
