import { print } from 'graphql';
import zod from 'zod';

import { Document } from '../Document';
import { Fragment } from '../Fragment';

describe('Document', () => {
  describe('Operation type', () => {
    test('Query', () => {
      const document = new Document({
        operationType: 'query',
        schema: zod.string(),
        operationName: 'q',
      });
      expect(print(document.gql())).toMatchInlineSnapshot(`
        "{
          q
        }"
      `);
    });

    test('Mutation', () => {
      const document = new Document({
        operationType: 'mutation',
        schema: zod.string(),
        operationName: 'm',
      });

      expect(print(document.gql())).toMatchInlineSnapshot(`
        "mutation {
          m
        }"
      `);
    });
  });

  describe('Variables', () => {
    test('Scalars', () => {
      const fragment = new Fragment('F', {
        a1: zod.string(),
        a2: { a3: zod.number() },
      });
      const document = new Document({
        operationType: 'query',
        operationName: 'q',
        schema: { a1: fragment },
        variables: {
          v1: { type: zod.string() },
          v2: { type: zod.boolean() },
          v3: { type: zod.number() },
        },
      });
      expect(print(document.gql())).toMatchInlineSnapshot(`
        "query Q($v1: String!, $v2: Boolean!, $v3: Int!) {
          q(v1: $v1, v2: $v2, v3: $v3) {
            a1 {
              ...F
            }
          }
        }

        fragment F on F {
          a1
          a2 {
            a3
          }
        }"
      `);
    });

    test('Required', () => {
      const document = new Document({
        operationType: 'query',
        operationName: 'q',
        schema: zod.string(),
        variables: {
          v1: { type: zod.string() },
          v2: { type: zod.boolean().optional() },
          v3: { type: zod.number() },
        },
      });
      expect(print(document.gql())).toMatchInlineSnapshot(`
        "query Q($v1: String!, $v2: Boolean, $v3: Int!) {
          q(v1: $v1, v2: $v2, v3: $v3)
        }"
      `);
    });

    test('ID', () => {
      const document = new Document({
        operationType: 'query',
        operationName: 'q',
        schema: zod.string(),
        variables: {
          id: { type: zod.string(), name: 'ID' },
        },
      });
      expect(print(document.gql())).toMatchInlineSnapshot(`
        "query Q($id: ID!) {
          q(id: $id)
        }"
      `);
    });

    test('Object', () => {
      const document = new Document({
        operationType: 'query',
        operationName: 'q',
        schema: zod.string(),
        variables: {
          v2: {
            type: zod.object({ v1: zod.string(), v2: zod.number() }),
            name: 'MyObjectInput',
          },
        },
      });
      expect(print(document.gql())).toMatchInlineSnapshot(`
        "query Q($v2: MyObjectInput!) {
          q(v2: $v2)
        }"
      `);
    });

    test('Array', () => {
      const document = new Document({
        operationType: 'query',
        operationName: 'q',
        schema: zod.string(),
        variables: {
          v1: { type: zod.array(zod.string()) },
          v2: {
            type: zod.array(zod.object({ v1: zod.string(), v2: zod.number() })),
            name: 'MyObjectInput',
          },
          v3: { type: zod.array(zod.array(zod.string())) },
          v4: { type: zod.array(zod.string()).optional() },
        },
      });
      expect(print(document.gql())).toMatchInlineSnapshot(`
        "query Q($v1: [String]!, $v2: [MyObjectInput]!, $v3: [[String]]!, $v4: [String]) {
          q(v1: $v1, v2: $v2, v3: $v3, v4: $v4)
        }"
      `);
    });
  });

  describe('Schema', () => {
    test('Object', () => {
      const document = new Document({
        operationType: 'mutation',
        operationName: 'm',
        schema: {
          a1: zod.string(),
          a2: zod.number(),
          a3: zod.boolean(),
        },
      });

      expect(print(document.gql())).toMatchInlineSnapshot(`
        "mutation {
          m {
            a1
            a2
            a3
          }
        }"
      `);
    });

    test('Array', () => {
      const document = new Document({
        operationType: 'mutation',
        operationName: 'm',
        schema: {
          a1: [zod.string()],
          a2: [[zod.number()]],
          a3: zod.boolean(),
        },
      });

      expect(print(document.gql())).toMatchInlineSnapshot(`
        "mutation {
          m {
            a1
            a2
            a3
          }
        }"
      `);
    });

    test('Fragments', () => {
      const f1 = new Fragment('F1', {
        a1: zod.string(),
        a2: zod.number(),
        a3: zod.boolean(),
      });

      const f2 = new Fragment('F2', {
        a1: zod.string(),
        a2: zod.number(),
        a3: zod.boolean(),
        a4: f1,
      });

      const document = new Document({
        operationType: 'mutation',
        operationName: 'm',
        schema: {
          f1,
          f2,
          f3: f1,
        },
        variables: {
          email: { type: zod.string() },
          password: { type: zod.string() },
        },
      });
      expect(print(document.gql())).toMatchInlineSnapshot(`
        "mutation M($email: String!, $password: String!) {
          m(email: $email, password: $password) {
            f1 {
              ...F1
            }
            f2 {
              ...F2
            }
            f3 {
              ...F1
            }
          }
        }

        fragment F1 on F1 {
          a1
          a2
          a3
        }

        fragment F2 on F2 {
          a1
          a2
          a3
          a4 {
            ...F1
          }
        }"
      `);
    });

    test('Nested', () => {
      const f1 = new Fragment('F1', {
        a1: zod.string(),
        a2: zod.number(),
        a3: zod.boolean(),
      });

      const f2 = new Fragment('F2', {
        a1: zod.string(),
        a2: zod.number(),
        a3: zod.boolean(),
      });

      const fragment = new Document({
        operationType: 'query',
        operationName: 'q',
        schema: {
          f1: { lvl1: { data: [f1] } },
          f2: f1,
          f3: { lvl1: { lvl2: [f2] } },
        },
      });

      expect(print(fragment.gql())).toMatchInlineSnapshot(`
        "{
          q {
            f1 {
              lvl1 {
                data {
                  ...F1
                }
              }
            }
            f2 {
              ...F1
            }
            f3 {
              lvl1 {
                lvl2 {
                  ...F2
                }
              }
            }
          }
        }

        fragment F1 on F1 {
          a1
          a2
          a3
        }

        fragment F2 on F2 {
          a1
          a2
          a3
        }"
      `);
    });
  });
});
