import prisma from "../prismaClient.js"                  
import bcrypt from "bcrypt"
import {generateToken} from "../config/jwt.js"
import { create } from "node:domain";

export const signUp = async(req, res) => {
  const {name, email, password} = req.body;

  // if(!name || !email || !password){
  //   throw new Error("")
  // }

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) return res.status(400).json({ error: "User exists" });

  const hashed = await bcrypt.hash(password, 10);

  const user = await prisma.user.create({
    data: {
      name,
      email,
      accounts: {
        create:{
          provider: "LOCAL",
          providerAccountId: email,
          passwordHash: hashed,
        },
      },
    },
  });

  const token = generateToken(user.id);

  res.json({token, user});

}


export const login = async (req, res) => {
  const { email, password } = req.body;

  const account = await prisma.authAccount.findFirst({
    where: {
      provider: "LOCAL",
      providerAccountId: email,
    },
    include: { user: true },
  });

  if (!account) return res.status(400).json({ error: "Invalid credentials" });

  const valid = await bcrypt.compare(password, account.passwordHash);
  if (!valid) return res.status(400).json({ error: "Invalid credentials" });

  const token = generateToken(account.user.id);
  res.json({ token, user: account.user });
};