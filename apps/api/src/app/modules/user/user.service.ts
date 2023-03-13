import { add } from 'date-fns';
import jwt from 'jsonwebtoken';

import { accessSecret, expirationInterval } from '@config/vars';
import prisma from '@libs/db/prisma';
import { generateToken } from '@modules/token/token.service';
import { TOKEN_TYPE } from '@prisma/client';
import hash from '@utils/hash';

prisma.$use(async (params, next) => {
  if (
    (params.action === 'create' || params.action === 'update') &&
    params.model === 'User'
  ) {
    if (params.args.data.password) {
      const { data } = params.args;
      const nextPassword = await hash(data.password);
      return next({
        ...params,
        args: { ...params.args, data: { ...data, password: nextPassword } },
      });
    }
  }

  return next(params);
});

export async function generateUserToken(
  user: number,
): Promise<{ token: string; expiresIn: string }> {
  return new Promise((resolve, reject) => {
    const payload = {
      sub: user,
    };

    const expiresIn = add(new Date(), { minutes: expirationInterval });

    jwt.sign(
      payload,
      accessSecret,
      {
        expiresIn: expiresIn.getTime(),
      },
      (error, token) => {
        if (error || !token) {
          reject('Unable to generate token');
        } else {
          resolve({ token, expiresIn: expiresIn.toISOString() });
        }
      },
    );
  });
}

export async function generateTokenResponse(user: number) {
  const tokenType = 'Bearer';
  const { token: accessToken, expiresIn } = await generateUserToken(user);
  const { token: refreshToken } = await generateToken(
    user,
    TOKEN_TYPE.REFRESH,
    {
      days: 2,
    },
  );
  return {
    tokenType,
    accessToken,
    refreshToken,
    expiresIn,
  };
}
