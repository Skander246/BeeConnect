import localforageModule from 'localforage';

import { MockedProvider } from '@apollo/client/testing';
import { render, screen } from '@testing-library/react';

const localforage: typeof localforageModule =
  jest.createMockFromModule('localforage');

describe('useStartup', () => {
  it('Should return null when no user is defined in local', () => {
    localforage.getItem = async (_key: string) => {
      return null;
    };
  });
});
