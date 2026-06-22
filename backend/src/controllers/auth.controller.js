import bcrypt from "bcryptjs";
import { z } from "zod";

import { prisma } from "../lib/prisma.js";
import { signToken } from "../lib/jwt.js";
import { HttpError } from "../lib/http.js";
import { ROLES } from "../constants.js";

const publicUser = { id: true, name: true, email: true, role: true, createdAt: true };

const registerSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  password: z.string().min(6),
  // Students self-register by default. Advisor/admin accounts are created by an admin.
  role: z.enum([ROLES.STUDENT, ROLES.ADVISOR, ROLES.ADMIN]).optional(),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export async function register(req, res) {
  const data = registerSchema.parse(req.body);

  const passwordHash = await bcrypt.hash(data.password, 10);
  const user = await prisma.user.create({
    data: {
      name: data.name,
      email: data.email,
      passwordHash,
      role: data.role || ROLES.STUDENT,
    },
    select: publicUser,
  });

  const token = signToken({ sub: user.id, role: user.role });
  res.status(201).json({ user, token });
}

export async function login(req, res) {
  const data = loginSchema.parse(req.body);

  const user = await prisma.user.findUnique({ where: { email: data.email } });
  if (!user) throw new HttpError(401, "Invalid email or password");

  const ok = await bcrypt.compare(data.password, user.passwordHash);
  if (!ok) throw new HttpError(401, "Invalid email or password");

  const token = signToken({ sub: user.id, role: user.role });
  res.json({
    user: { id: user.id, name: user.name, email: user.email, role: user.role },
    token,
  });
}

export async function me(req, res) {
  res.json({ user: req.user });
}
