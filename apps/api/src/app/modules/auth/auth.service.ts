import { clientUrl, mailExpiration } from '@config/vars';
import prisma from '@libs/db/prisma';
import { generateToken } from '@modules/token/token.service';
import { TOKEN_TYPE, User } from '@prisma/client';
import { sandMail } from '@utils/email';
import { UserInputError } from '@utils/errors';

export const registerService = async (
  data: Parameters<typeof prisma.user.create>['0']['data'],
) => {
  const { username, email } = data;

  const user = await prisma.user.findFirst({
    where: { OR: [{ username: username }, { email: email }] },
  });

  if (user) {
    throw new UserInputError(
      user.email === email
        ? 'Email deja existe'
        : "Nom d'utilisateur deja exist",
    );
  }

  return prisma.user.create({ data });
};

interface ISendMailForgetPassword extends User {
  token: string;
}

export const sendMailForgetPassword = async ({
  id,
  email,
  token,
}: ISendMailForgetPassword) => {
  return await sandMail({
    to: email,
    text: `${clientUrl}/reset-password/${id}/${token}`,
  });
};

export const handelForgetPassword = async ({ id, ...props }: User) => {
  const { token } = await generateToken(id, TOKEN_TYPE.FORGET, {
    days: mailExpiration,
  });

  await sendMailForgetPassword({
    ...props,
    token,
    id,
  });

  return true;
};
