import http from 'http';

import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@apollo/server/express4';
import { ApolloServerPluginDrainHttpServer } from '@apollo/server/plugin/drainHttpServer';

import getApp from './express';
import getSchema from './graphql';
import { isDev } from './vars';

export default async function getServer() {
  const [app, schema] = await Promise.all([getApp(), getSchema()]);

  const httpServer = http.createServer(app);

  const server = new ApolloServer({
    schema,
    csrfPrevention: false,
    introspection: isDev,
    plugins: [ApolloServerPluginDrainHttpServer({ httpServer })],
  });

  await server.start();

  app.use(
    expressMiddleware(server, {
      context: async ({ req }) => req,
    }),
  );

  return httpServer;
}
