/* eslint-disable no-console */
import { createUploadLink } from 'apollo-upload-client';

import {
  ApolloClient,
  InMemoryCache,
  ApolloLink,
  Observable,
  Operation,
} from '@apollo/client';
import { onError } from '@apollo/client/link/error';

import { Token } from './auth';
import { Language } from './i18n';

interface UserConfig {
  language: Language;
}

let token: Token = {
  accessToken: '',
  expiresIn: '',
  refreshToken: '',
  tokenType: '',
};

let userConfig: UserConfig = {
  language: Language.FR,
};

export function setToken(nextToken: Token) {
  token = nextToken;
}

export function getToken() {
  return token;
}

export function setUserConfig(NewConfig: UserConfig) {
  userConfig = NewConfig;
}

const request = async (operation: Operation) => {
  operation.setContext({
    headers: {
      Authorization: token ? `Bearer ${token.accessToken}` : '',
      'accept-language': userConfig.language,
    },
  });
};

const requestLink = new ApolloLink(
  (operation, forward) =>
    new Observable((observer) => {
      let handle: any | undefined;
      Promise.resolve(operation)
        .then((oper) => request(oper))
        .then(() => {
          handle = forward(operation).subscribe({
            next: observer.next.bind(observer),
            error: observer.error.bind(observer),
            complete: observer.complete.bind(observer),
          });
        })
        .catch(observer.error.bind(observer));

      return () => {
        if (handle) handle.unsubscribe();
      };
    }),
);

export default new ApolloClient({
  link: ApolloLink.from([
    requestLink,
    onError(({ graphQLErrors, networkError }) => {
      if (graphQLErrors) {
        graphQLErrors.forEach(({ message, locations, path }) =>
          console.log(
            `[GraphQL error]: Message: ${message}, Location: ${locations}, Path: ${path}`,
          ),
        );
      }
      if (networkError) console.log(`[Network error]: ${networkError}`);
    }),
    createUploadLink({
      uri: process.env['NX_API_URL'] as string,
    }),
  ]),
  cache: new InMemoryCache(),
});
