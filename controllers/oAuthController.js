// controllers/oauthController.js

import prisma from "../prismaClient.js";
import { generateToken } from "../utils/jwt.js";

export const handleOAuthLogin = async (profile, provider, res) => {
  const email = profile.email;
  const providerId = profile.providerId;
  const name = profile.name;

  let account = await prisma.authAccount.findFirst({
    where: {
      provider,
      providerAccountId: providerId,
    },
    include: { user: true },
  });

  if (!account) {
    let user = null;

    if (email) {
      user = await prisma.user.findUnique({ where: { email } });
    }

    if (!user) {
      user = await prisma.user.create({
        data: { name, email },
      });
    }

    account = await prisma.authAccount.create({
      data: {
        userId: user.id,
        provider,
        providerAccountId: providerId,
      },
      include: { user: true },
    });
  }

  const token = generateToken(account.user.id);

  res.cookie("token", token, {
    httpOnly: true,
    secure: true,       // true in production (HTTPS)
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  return res.redirect(process.env.FRONTEND_URL);
};