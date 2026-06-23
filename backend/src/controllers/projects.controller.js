import { z } from "zod";

import { prisma } from "../lib/prisma.js";
import { HttpError } from "../lib/http.js";
import { assertProjectAccess } from "../lib/access.js";
import { ROLES, STAGE_STATUS, PROJECT_STATUS } from "../constants.js";

const projectInclude = {
  advisor: { select: { id: true, name: true, email: true } },
  term: true,
  currentStage: true,
  members: { include: { student: { select: { id: true, name: true, email: true } } } },
  // Per-stage rows (ordered) — lets the dashboard/timeline work from one call.
  stages: { include: { stage: true }, orderBy: { stage: { orderIndex: "asc" } } },
};

// GET /api/projects  -> role-filtered list
export async function listProjects(req, res) {
  const { role, id } = req.user;

  let where = {};
  if (role === ROLES.ADVISOR) where = { advisorId: id };
  else if (role === ROLES.STUDENT) where = { members: { some: { studentId: id } } };
  // admin -> no filter

  const projects = await prisma.project.findMany({
    where,
    include: projectInclude,
    orderBy: { updatedAt: "desc" },
  });
  res.json({ projects });
}

// GET /api/projects/:id
export async function getProject(req, res) {
  const id = Number(req.params.id);
  await assertProjectAccess(req.user, id);

  const project = await prisma.project.findUnique({
    where: { id },
    include: {
      ...projectInclude,
      stages: { include: { stage: true }, orderBy: { stage: { orderIndex: "asc" } } },
    },
  });
  res.json({ project });
}

const createSchema = z.object({
  title: z.string().min(1),
  description: z.string().optional(),
  type: z.string().optional(),
  termId: z.number().int(),
  advisorId: z.number().int().optional(),
  memberStudentIds: z.array(z.number().int()).optional(),
});

// POST /api/projects  (advisor | admin)
// Creates the project AND initializes one ProjectStage row per template stage.
export async function createProject(req, res) {
  const data = createSchema.parse(req.body);

  // Advisor creating a project is the advisor unless an admin overrides it.
  const advisorId =
    req.user.role === ROLES.ADMIN && data.advisorId ? data.advisorId : req.user.id;

  const stages = await prisma.stage.findMany({ orderBy: { orderIndex: "asc" } });
  if (stages.length === 0) {
    throw new HttpError(400, "No stages defined. Seed stages first.");
  }
  const firstStage = stages[0];

  const project = await prisma.$transaction(async (tx) => {
    const created = await tx.project.create({
      data: {
        title: data.title,
        description: data.description,
        type: data.type || "THESIS",
        termId: data.termId,
        advisorId,
        currentStageId: firstStage.id,
        overallStatus: PROJECT_STATUS.ACTIVE,
        members: data.memberStudentIds?.length
          ? {
              create: data.memberStudentIds.map((studentId, i) => ({
                studentId,
                roleInGroup: i === 0 ? "leader" : "member",
              })),
            }
          : undefined,
        // one ProjectStage per template stage; first stage starts IN_PROGRESS
        stages: {
          create: stages.map((s) => ({
            stageId: s.id,
            status: s.id === firstStage.id ? STAGE_STATUS.IN_PROGRESS : STAGE_STATUS.NOT_STARTED,
            startedAt: s.id === firstStage.id ? new Date() : null,
          })),
        },
      },
      include: projectInclude,
    });
    return created;
  });

  res.status(201).json({ project });
}

const updateSchema = z.object({
  title: z.string().min(1).optional(),
  description: z.string().optional(),
  type: z.string().optional(),
  overallStatus: z.enum(Object.values(PROJECT_STATUS)).optional(),
  advisorId: z.number().int().optional(),
});

// PATCH /api/projects/:id  (advisor of project | admin)
export async function updateProject(req, res) {
  const id = Number(req.params.id);
  const existing = await assertProjectAccess(req.user, id);

  if (req.user.role === ROLES.STUDENT) {
    throw new HttpError(403, "Students cannot edit project details");
  }

  const data = updateSchema.parse(req.body);
  // Only admin may reassign the advisor.
  if (data.advisorId && req.user.role !== ROLES.ADMIN) delete data.advisorId;

  const project = await prisma.project.update({
    where: { id: existing.id },
    data,
    include: projectInclude,
  });
  res.json({ project });
}

// DELETE /api/projects/:id  (advisor of project | admin)
export async function deleteProject(req, res) {
  const id = Number(req.params.id);
  await assertProjectAccess(req.user, id);
  if (req.user.role === ROLES.STUDENT) {
    throw new HttpError(403, "Students cannot delete projects");
  }
  await prisma.project.delete({ where: { id } });
  res.status(204).send();
}

// GET /api/projects/:id/stages  -> ordered ProjectStage rows for the project
export async function listProjectStages(req, res) {
  const id = Number(req.params.id);
  await assertProjectAccess(req.user, id);

  const stages = await prisma.projectStage.findMany({
    where: { projectId: id },
    include: { stage: true },
    orderBy: { stage: { orderIndex: "asc" } },
  });
  res.json({ stages });
}
