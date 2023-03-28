import { print } from 'graphql';
import zod from 'zod';

import { Fragment } from '../Fragment';

describe('Fragment', () => {
  describe('Schema', () => {
    test('Object arguments', () => {
      const fragment = new Fragment('F1', {
        a1: zod.string(),
        a2: zod.number(),
        a3: zod.boolean(),
        a4: {
          a5: zod.string(),
          a6: {
            a7: zod.number(),
          },
        },
      });

      expect(print(fragment.gql())).toMatchInlineSnapshot(`
        "fragment F1_0 on F1 {
          a1
          a2
          a3
          a4 {
            a5
            a6 {
              a7
            }
          }
        }"
      `);
    });

    test('Array arguments', () => {
      const fragment = new Fragment('F1', {
        a1: [zod.string()],
        a2: zod.array(zod.string()),
        a3: [[zod.string()]],
        a4: zod.array(zod.array(zod.string()).optional()),
      });

      expect(print(fragment.gql())).toMatchInlineSnapshot(`
        "fragment F1_0 on F1 {
          a1
          a2
          a3
          a4
        }"
      `);
    });

    test('Fragment arguments', () => {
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

      const fragment = new Fragment('F3', {
        f1,
        f2,
      });
      expect(print(fragment.gql())).toMatchInlineSnapshot(`
        "fragment F3_0 on F3 {
          f1 {
            ...F1_0
          }
          f2 {
            ...F2_0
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

    test('Fragment unique arguments', () => {
      const f1 = new Fragment('F1', {
        a1: zod.string(),
        a2: zod.number(),
        a3: zod.boolean(),
      });

      const f2 = new Fragment('F2', {
        f1,
        f2: f1,
      });

      const f3 = new Fragment('F3', { f1, f2 });

      expect(print(f2.gql())).toMatchInlineSnapshot(`
        "fragment F2_0 on F2 {
          f1 {
            ...F1_0
          }
          f2 {
            ...F1_0
          }
        }

        fragment F1_0 on F1 {
          a1
          a2
          a3
        }"
      `);
      expect(print(f3.gql())).toMatchInlineSnapshot(`
        "fragment F3_0 on F3 {
          f1 {
            ...F1_0
          }
          f2 {
            ...F2_1
          }
        }

        fragment F1_0 on F1 {
          a1
          a2
          a3
        }

        fragment F2_1 on F2 {
          f1 {
            ...F1_0
          }
          f2 {
            ...F1_0
          }
        }"
      `);
    });

    test('Nested Fragments', () => {
      const f1 = new Fragment('F1', {
        a1: zod.string(),
        a2: zod.number(),
        a3: [zod.boolean()],
        a4: {
          a5: [[zod.string()]],
          a6: {
            a7: [zod.number()],
          },
        },
      });

      const f2 = new Fragment('F2', {
        a1: [zod.string()],
        a2: [zod.string()],
        a3: [[zod.string()]],
      });

      const fragment = new Fragment('F3', {
        a1: { a2: { a3: [f1] } },
        a4: f1,
        a5: { a6: f2 },
      });

      expect(print(fragment.gql())).toMatchInlineSnapshot(`
        "fragment F3_0 on F3 {
          a1 {
            a2 {
              a3 {
                ...F1_0
              }
            }
          }
          a4 {
            ...F1_0
          }
          a5 {
            a6 {
              ...F2_0
            }
          }
        }

        fragment F1_0 on F1 {
          a1
          a2
          a3
          a4 {
            a5
            a6 {
              a7
            }
          }
        }

        fragment F2_0 on F2 {
          a1
          a2
          a3
        }"
      `);
    });
  });

  describe('Paths', () => {
    test('Object arguments', () => {
      const fragment = new Fragment('F1', {
        a1: zod.string(),
        a2: zod.number(),
        a3: zod.boolean(),
        a4: {
          a5: zod.string(),
          a6: {
            a7: zod.number(),
          },
        },
        a8: {
          a9: zod.string(),
          a10: {
            a11: zod.number(),
          },
        },
      });

      expect(print(fragment.gql(['a1', 'a3', 'a4.a5', 'a8.a10.a11'])))
        .toMatchInlineSnapshot(`
        "fragment F1_0 on F1 {
          a1
          a3
          a4 {
            a5
          }
          a8 {
            a10 {
              a11
            }
          }
        }"
      `);
    });

    test('Fragment arguments', () => {
      const f1 = new Fragment('F1', {
        a1: [zod.string()],
        a2: zod.number(),
        a3: zod.boolean(),
        a4: {
          a5: [zod.string()],
          a6: {
            a7: zod.number(),
          },
        },
      });

      const f2 = new Fragment('F2', {
        b1: zod.string(),
        b2: zod.number(),
        b3: zod.boolean(),
        b4: {
          b5: [zod.string()],
          b6: {
            b7: zod.number(),
          },
        },
      });

      const fragment = new Fragment('F3', {
        f1: f1,
        f2: f2,
      });

      expect(
        print(
          fragment.gql([
            'f1.a2',
            'f1.a3',
            'f2.b1',
            'f2.b3',
            'f2.b4.b5',
            'f2.b4.b6.b7',
          ]),
        ),
      ).toMatchInlineSnapshot(`
        "fragment F3_0 on F3 {
          f1 {
            ...F1_0
          }
          f2 {
            ...F2_0
          }
        }

        fragment F1_0 on F1 {
          a2
          a3
        }

        fragment F2_0 on F2 {
          b1
          b3
          b4 {
            b5
            b6 {
              b7
            }
          }
        }"
      `);
    });
    test('Empty Fragment', () => {
      const f1 = new Fragment('F1', {
        a1: { a2: zod.string() },
      });
      const fragment = new Fragment('F', {
        f1,
      });

      expect(() => fragment.doc(['f1.a1'] as any)).toThrowError();
    });
  });

  it('Should return all fields', () => {
    const f1 = new Fragment('F1', {
      a1: { a2: zod.string() },
    });
    const fragment = new Fragment('F', {
      f1,
    });

    expect(print(fragment.gql())).toMatchInlineSnapshot(`
      "fragment F_0 on F {
        f1 {
          ...F1_0
        }
      }

      fragment F1_0 on F1 {
        a1 {
          a2
        }
      }"
    `);
  });

  it('Should create a new fragment name', () => {
    const f1 = new Fragment('F1', {
      a1: { a2: zod.string() },
      a3: zod.string(),
    });
    const fragment = new Fragment('F', {
      f1,
    });

    expect(print(fragment.gql())).toMatchInlineSnapshot(`
      "fragment F_0 on F {
        f1 {
          ...F1_0
        }
      }

      fragment F1_0 on F1 {
        a1 {
          a2
        }
        a3
      }"
    `);
    expect(print(fragment.gql(['f1.a1.a2']))).toMatchInlineSnapshot(`
      "fragment F_1 on F {
        f1 {
          ...F1_1
        }
      }

      fragment F1_1 on F1 {
        a1 {
          a2
        }
      }"
    `);
  });
});
