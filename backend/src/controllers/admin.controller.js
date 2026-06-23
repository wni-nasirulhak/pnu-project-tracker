import bcrypt from "bcryptjs";
import { z } from "zod";

import { prisma } from "../lib/prisma.js";
import { HttpError } from "../lib/http.js";
import { ROLES } from "../constants.js";

const publicUser = { id: true, name: true, email: true, role: true, createdAt: true };

// ---------------- Users ----------------

// GET /api/admin/users
export async function listUsers(req, res) {
  const users = await prisma.user.findMany({ select: publicUser, orderBy: { id: "asc" } });
  res.json({ users });
}

const createUserSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  password: z.string().min(6),
  role: z.enum([ROLES.STUDENT, ROLES.ADVISOR, ROLES.ADMIN]),
});

// POST /api/admin/users
export async function createUser(req, res) {
  const data = createUserSchema.parse(req.body);
  const passwordHash = await bcrypt.hash(data.password, 10);
  const user = await prisma.user.create({
    data: { name: data.name, email: data.email, passwordHash, role: data.role },
    select: publicUser,
  });
  res.status(201).json({ user });
}

const updateUserSchema = z.object({
  name: z.string().min(1).optional(),
  role: z.enum([ROLES.STUDENT, ROLES.ADVISOR, ROLES.ADMIN]).optional(),
});

// PATCH /api/admin/users/:id
export async function updateUser(req, res) {
  const id = Number(req.params.id);
  const data = updateUserSchema.parse(req.body);
  const user = await prisma.user.update({ where: { id }, data, select: publicUser });
  res.json({ user });
}

// ---------------- Academic terms ----------------

// GET /api/admin/terms
export async function listTerms(req, res) {
  const terms = await prisma.academicTerm.findMany({ orderBy: { id: "desc" } });
  res.json({ terms });
}

const createTermSchema = z.object({
  name: z.string().min(1),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  isActive: z.boolean().optional(),
});

// POST /api/admin/terms
export async function createTerm(req, res) {
  const data = createTermSchema.parse(req.body);
  const term = await prisma.academicTerm.create({
    data: {
      name: data.name,
      startDate: data.startDate ? new Date(data.startDate) : null,
      endDate: data.endDate ? new Date(data.endDate) : null,
      isActive: data.isActive ?? false,
    },
  });
  res.status(201).json({ term });
}

const updateTermSchema = z.object({
  name: z.string().min(1).optional(),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  isActive: z.boolean().optional(),
});

// PATCH /api/admin/terms/:id  (setting isActive=true deactivates the others)
export async function updateTerm(req, res) {
  const id = Number(req.params.id);
  const data = updateTermSchema.parse(req.body);

  const patch = {};
  if (data.name !== undefined) patch.name = data.name;
  if (data.startDate !== undefined) patch.startDate = data.startDate ? new Date(data.startDate) : null;
  if (data.endDate !== undefined) patch.endDate = data.endDate ? new Date(data.endDate) : null;
  if (data.isActive !== undefined) patch.isActive = data.isActive;

  const term = await prisma.$transaction(async (tx) => {
    if (data.isActive === true) {
      await tx.academicTerm.updateMany({ where: { NOT: { id } }, data: { isActive: false } });
    }
    return tx.academicTerm.update({ where: { id }, data: patch });
  });
  res.json({ term });
}

// ---------------- Stage template ----------------

const updateStageSchema = z.object({
  name: z.string().min(1).optional(),
  description: z.string().optional(),
  orderIndex: z.number().int().optional(),
  defaultDurationDays: z.number().int().optional(),
});

// PATCH /api/admin/stages/:id  (edit the shared stage template)
export async function updateStage(req, res) {
  const id = Number(req.params.id);
  const data = updateStageSchema.parse(req.body);
  if (Object.keys(data).length === 0) throw new HttpError(400, "Nothing to update");
  const stage = await prisma.stage.update({ where: { id }, data });
  res.json({ stage });
}
