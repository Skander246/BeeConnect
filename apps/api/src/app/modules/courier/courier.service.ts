import { GraphQLError } from 'graphql';

import prisma from '@libs/db/prisma';
import { User, Courier } from '@prisma/client';

export async function getUserCourier<E extends boolean = false>(
  user: User,
  allowNotFound?: E,
): Promise<E extends true ? Courier | null : Courier> {
  async function getCourier() {
    if (user.role === 'COURIER') {
      return prisma.courier.findUnique({ where: { userId: user.id } });
    }

    return null;
  }

  const courier = await getCourier();

  if (!courier) {
    if (!allowNotFound) throw new GraphQLError('Unauthorized');
    return null as any;
  }

  return courier;
}
