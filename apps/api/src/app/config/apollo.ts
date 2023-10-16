import http from 'http';

import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@apollo/server/express4';
import { ApolloServerPluginDrainHttpServer } from '@apollo/server/plugin/drainHttpServer';

import { WebSocketServer } from 'ws';
import { useServer } from 'graphql-ws/lib/use/ws';

import getApp from './express';
import getSchema from './graphql';
import { accessSecret, isDev } from './vars';

import jwt from 'jsonwebtoken';
import prisma from '@libs/db/prisma';

export default async function getServer() {
  const [app, schema] = await Promise.all([getApp(), getSchema()]);

  const httpServer = http.createServer(app);

  // Creating the WebSocket server
  const wsServer = new WebSocketServer({
    // This is the `httpServer` we created in a previous step.
    server: httpServer,
    // Pass a different path here if app.use
    // serves expressMiddleware at a different path
    path: '/graphql',
  });

  // Hand in the schema we just created and have the
  // WebSocketServer start listening.
  const serverCleanup = useServer(
    {
      schema,
      context: async (ctx) => {
        return {
          user: (ctx.extra.request as any).user,
        };
      },
      onConnect: async (ctx: any, ...args: any[]) => {
        try {
          const token = ctx.connectionParams.Authorization.replace(
            'Bearer ',
            '',
          );

          const payload = await jwt.verify(token, accessSecret);

          const user = await prisma.user.findUnique({
            where: { id: Number(payload.sub) },
          });

          ctx.extra.request.user = user;
        } catch {}
      },
    },
    wsServer,
  );

  const server = new ApolloServer({
    schema,
    csrfPrevention: false,
    introspection: isDev,
    plugins: [
      // Proper shutdown for the HTTP server.
      ApolloServerPluginDrainHttpServer({ httpServer }),

      // Proper shutdown for the WebSocket server.
      {
        async serverWillStart() {
          return {
            async drainServer() {
              await serverCleanup.dispose();
            },
          };
        },
      },
    ],
  });

  await server.start();

  app.use(
    expressMiddleware(server, {
      context: async ({ req }) => req,
    }),
  );

  return httpServer;
}
