import { print } from 'graphql';
import { z } from 'zod';

import { Document } from '../Document';
import { Fragment } from '../Fragment';

describe('Document', () => {
  describe('Operation type', () => {
    test('Query', () => {
      const document = new Document({
        operationType: 'query',
        schema: z.string(),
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
        schema: z.string(),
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
        a1: z.string(),
        a2: { a3: z.number() },
      });
      const document = new Document({
        operationType: 'query',
        operationName: 'q',
        schema: { a1: fragment },
        variables: {
          v1: { type: z.string() },
          v2: { type: z.boolean() },
          v3: { type: z.number() },
        },
      });
      expect(print(document.gql())).toMatchInlineSnapshot(`
        "query Q($v1: String!, $v2: Boolean!, $v3: Int!) {
          q(v1: $v1, v2: $v2, v3: $v3) {
            a1 {
              ...F_0
            }
          }
        }

        fragment F_0 on F {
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
        schema: z.string(),
        variables: {
          v1: { type: z.string() },
          v2: { type: z.boolean().optional() },
          v3: { type: z.number() },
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
        schema: z.string(),
        variables: {
          id: { type: z.string(), name: 'ID' },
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
        schema: z.string(),
        variables: {
          v2: {
            type: z.object({ v1: z.string(), v2: z.number() }),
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
        schema: z.string(),
        variables: {
          v1: { type: z.array(z.string()) },
          v2: {
            type: z.array(z.object({ v1: z.string(), v2: z.number() })),
            name: 'MyObjectInput',
          },
          v3: { type: z.array(z.array(z.string())) },
          v4: { type: z.array(z.string()).optional() },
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
          a1: z.string(),
          a2: z.number(),
          a3: z.boolean(),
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
          a1: [z.string()],
          a2: [[z.number()]],
          a3: z.boolean(),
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
        a1: z.string(),
        a2: z.number(),
        a3: z.boolean(),
      });

      const f2 = new Fragment('F2', {
        a1: z.string(),
        a2: z.number(),
        a3: z.boolean(),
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
          email: { type: z.string() },
          password: { type: z.string() },
        },
      });
      expect(print(document.gql())).toMatchInlineSnapshot(`
        "mutation M($email: String!, $password: String!) {
          m(email: $email, password: $password) {
            f1 {
              ...F1_0
            }
            f2 {
              ...F2_0
            }
            f3 {
              ...F1_0
            }
          }
        }

        fragment F1_0 on F1 {
          a1
          a2
          a3
        }

        fragment F2_0 on F2 {
          a1
          a2
          a3
          a4 {
            ...F1_0
          }
        }"
      `);
    });

    test('Nested', () => {
      const f1 = new Fragment('F1', {
        a1: z.string(),
        a2: z.number(),
        a3: z.boolean(),
      });

      const f2 = new Fragment('F2', {
        a1: z.string(),
        a2: z.number(),
        a3: z.boolean(),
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
                  ...F1_0
                }
              }
            }
            f2 {
              ...F1_0
            }
            f3 {
              lvl1 {
                lvl2 {
                  ...F2_0
                }
              }
            }
          }
        }

        fragment F1_0 on F1 {
          a1
          a2
          a3
        }

        fragment F2_0 on F2 {
          a1
          a2
          a3
        }"
      `);
    });
  });

  test('Fragment with paths', () => {
    const doc = new Document({
      schema: { a1: new Fragment('b', { b1: z.string() }), a2: z.string() },
      operationType: 'query',
      operationName: 'myQuery',
    });

    expect(print(doc.gql(['b1']))).toMatchInlineSnapshot(`
      "{
        myQuery {
          a1 {
            ...B_0
          }
          a2
        }
      }

      fragment B_0 on b {
        b1
      }"
    `);
  });
});
