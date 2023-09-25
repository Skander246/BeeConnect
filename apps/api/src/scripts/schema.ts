import { ESLint } from 'eslint';
import { writeFileSync } from 'fs';
import path from 'path';
import prettier from 'prettier';

import { handleFiles } from '@utils/readCodeFiles';
import upperFormat from '@utils/upperFormat';

import eslintConfig from '../../.eslintrc.json';

interface ApiInfo {
  path: string;
  module: string;
  name: string;
}

const query = [] as ApiInfo[];
const mutation = [] as ApiInfo[];

function getFile(table: ApiInfo[]) {
  return function (file: string, parent: string[]) {
    const moduleName = parent[parent.indexOf('modules') + 1];
    table.push({
      path: path
        .relative(path.join(__dirname, '../app/config'), file)
        .replaceAll('\\', '/')
        .replace('../', '@')
        .replace('.ts', ''),
      module: upperFormat(moduleName),
      name: moduleName,
    });
  };
}

handleFiles(path.join(__dirname, '../app/modules'), getFile(query), (file) => {
  if (file === 'query') return true;
  return !!file.match(/query.(json|ts|js)/);
});

handleFiles(
  path.join(__dirname, '../app/modules'),
  getFile(mutation),
  (file) => {
    if (file === 'mutation') return true;
    return !!file.match(/mutation.(json|ts|js)/);
  },
);

const file = `
import { GraphQLObjectType, GraphQLSchema } from 'graphql'

${query.map((q) => `import ${q.name}Queries from "${q.path}";`).join('\n')}
${mutation.map((q) => `import ${q.name}Mutations from "${q.path}";`).join('\n')}

async function addModule(object: Record<string, any>, moduleName: string) {
  const gql = await Promise.all(
    Object.entries(object).map(async ([key, api]) => {
      api.module = moduleName;
      return { [key]: await api.getGQL() };
    }),
  );

  return gql.reduce((result, row) => ({ ...result, ...row }), {}) as Record<
    string,
    any
  >;
}

export default async () => {
  const [queries, mutations] = await Promise.all([
    Promise.all([
      ${query
        .map(({ name, module }) => `addModule(${name}Queries, "${module}")`)
        .join(',')}
    ]),
    Promise.all([
      ${mutation
        .map(({ name, module }) => `addModule(${name}Mutations, "${module}")`)
        .join(',')}
    ]),
  ]);

  return new GraphQLSchema({
    query: new GraphQLObjectType({
      name: 'Query',
      fields: queries.reduce((result, row) => ({ ...result, ...row }), {}),
    }),
    mutation: new GraphQLObjectType({
      name: 'Mutation',
      fields: mutations.reduce((result, row) => ({ ...result, ...row }), {}),
    }),
  }); 
}
`;

async function formatFile(): Promise<void> {
  const { overrides, extends: extendPaths, ...config } = eslintConfig;
  const [_a, _b, { files: _files, ...override }] = overrides;
  const eslint = new ESLint({
    baseConfig: {
      ...config,
      extends: extendPaths.map((p) =>
        path.join(__dirname, '../../../.eslintrc.json', p),
      ),
    },
    fix: true,
    overrideConfig: override as any,
  });

  const results = await eslint.lintFiles([
    path.join(__dirname, '../app/config/graphql.ts'),
  ]);
  await ESLint.outputFixes(results);

  const error = results.find((r) => {
    return r.output;
  });

  if (error) {
    return formatFile();
  }
}

async function getSchema() {
  writeFileSync(
    path.join(__dirname, '../app/config/graphql.ts'),
    await prettier.format(file, {
      parser: 'typescript',
      singleQuote: true,
      trailingComma: 'all',
      arrowParens: 'always',
      endOfLine: 'lf',
      printWidth: 80,
    }),
  );
  await formatFile();
}

getSchema();
