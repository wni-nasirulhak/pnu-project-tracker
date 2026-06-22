import { z } from "zod";

import { prisma } from "../lib/prisma.js";
import { HttpError } from "../lib/http.js";
import { assertProjectAccess } from "../lib/access.js";
import {
  ROLES,
  STAGE_STATUS,
  PROJECT_STATUS,
  FEEDBACK_DECISION,
  canTransition,
} from "../constants.js";

// Which role is allowed to perform a given transition.
// Advisors/admins approve or send back; students drive the work forward.
const STUDENT_TRANSITIONS = new Set([
  `${STAGE_STATUS.NOT_STARTED}->${STAGE_STATUS.IN_PROGRESS}`,
  `${STAGE_STATUS.IN_PROGRESS}->${STAGE_STATUS.SUBMITTED}`,
  `${STAGE_STATUS.NEEDS_REVISION}->${STAGE_STATUS.IN_PROGRESS}`,
  `${STAGE_STATUS.NEEDS_REVISION}->${STAGE_STATUS.SUBMITTED}`,
]);
const ADVISOR_TRANSITIONS = new Set([
  `${STAGE_STATUS.SUBMITTED}->${STAGE_STATUS.APPROVED}`,
  `${STAGE_STATUS.SUBMITTED}->${STAGE_STATUS.NEEDS_REVISION}`,
]);

function roleMayTransition(role, from, to) {
  if (role === ROLES.ADMIN) return true;
  const key = `${from}->${to}`;
  if (role === ROLES.STUDENT) return STUDENT_TRANSITIONS.has(key);
  if (role === ROLES.ADVISOR) return ADVISOR_TRANSITIONS.has(key);
  return false;
}

async function loadProjectStage(id) {
  const ps = await prisma.projectStage.findUnique({
    where: { id },
    include: { stage: true, project: true },
  });
  if (!ps) throw new HttpError(404, "Project stage not found");
  return ps;
}

// GET /api/project-stages/:id  -> detail incl. submissions + feedback
export async function getProjectStage(req, res) {
  const id = Number(req.params.id);
  const ps = await loadProjectStage(id);
  await assertProjectAccess(req.user, ps.projectId);

  const detail = await prisma.projectStage.findUnique({
    where: { id },
    include: {
      stage: true,
      submissions: {
        include: { submittedBy: { select: { id: true, name: true } } },
        orderBy: { createdAt: "desc" },
      },
      feedbacks: {
        include: { author: { select: { id: true, name: true, role: true } } },
        orderBy: { createdAt: "desc" },
      },
    },
  });
  res.json({ projectStage: detail });
}

const transitionSchema = z.object({
  to: z.enum(Object.values(STAGE_STATUS)),
  comment: z.string().optional(),
  deadline: z.string().datetime().optional(),
});

// POST /api/project-stages/:id/transition
// The core of the system: moves one (project x stage) through its state machine,
// records the advisor's decision as feedback, and advances the project when a
// stage is APPROVED.
export async function transitionProjectStage(req, res) {
  const id = Number(req.params.id);
  const { to, comment, deadline } = transitionSchema.parse(req.body);

  const ps = await loadProjectStage(id);
  await assertProjectAccess(req.user, ps.projectId);

  const from = ps.status;

  if (!canTransition(from, to)) {
    throw new HttpError(409, `Invalid transition: ${from} -> ${to}`);
  }
  if (!roleMayTransition(req.user.role, from, to)) {
    throw new HttpError(403, `Your role may not perform: ${from} -> ${to}`);
  }

  const now = new Date();

  const result = await prisma.$transaction(async (tx) => {
    // Build the patch for this project stage based on the target status.
    const patch = { status: to };
    if (to === STAGE_STATUS.IN_PROGRESS && !ps.startedAt) patch.startedAt = now;
    if (to === STAGE_STATUS.SUBMITTED) patch.submittedAt = now;
    if (to === STAGE_STATUS.APPROVED) patch.approvedAt = now;
    if (deadline && (req.user.role === ROLES.ADVISOR || req.user.role === ROLES.ADMIN)) {
      patch.deadline = new Date(deadline);
    }

    const updated = await tx.projectStage.update({ where: { id }, data: patch });

    // Record advisor decision as feedback.
    if (to === STAGE_STATUS.APPROVED || to === STAGE_STATUS.NEEDS_REVISION) {
      await tx.feedback.create({
        data: {
          projectStageId: id,
          authorId: req.user.id,
          comment: comment || (to === STAGE_STATUS.APPROVED ? "Approved" : "Needs revision"),
          decision:
            to === STAGE_STATUS.APPROVED
              ? FEEDBACK_DECISION.APPROVED
              : FEEDBACK_DECISION.NEEDS_REVISION,
        },
      });
    }

    // On approval, advance the project to the next stage (or complete it).
    if (to === STAGE_STATUS.APPROVED) {
      const nextStage = await tx.stage.findFirst({
        where: { orderIndex: { gt: ps.stage.orderIndex } },
        orderBy: { orderIndex: "asc" },
      });

      if (nextStage) {
        await tx.project.update({
          where: { id: ps.projectId },
          data: { currentStageId: nextStage.id },
        });
        // Start the next project stage if it hasn't begun yet.
        const nextPs = await tx.projectStage.findUnique({
          where: { projectId_stageId: { projectId: ps.projectId, stageId: nextStage.id } },
        });
        if (nextPs && nextPs.status === STAGE_STATUS.NOT_STARTED) {
          await tx.projectStage.update({
            where: { id: nextPs.id },
            data: { status: STAGE_STATUS.IN_PROGRESS, startedAt: now },
          });
        }
      } else {
        // Last stage approved -> project is complete.
        await tx.project.update({
          where: { id: ps.projectId },
          data: { overallStatus: PROJECT_STATUS.COMPLETED },
        });
      }
    }

    return updated;
  });

  res.json({ projectStage: result });
}

const submissionSchema = z.object({
  note: z.string().optional(),
  // For now a URL/string. File upload (multipart) is left as a student assignment.
  fileUrl: z.string().optional(),
});

// POST /api/project-stages/:id/submissions  (student member)
// Minimal submission record. Extend with real file upload in an assignment.
export async function createSubmission(req, res) {
  const id = Number(req.params.id);
  const data = submissionSchema.parse(req.body);

  const ps = await loadProjectStage(id);
  await assertProjectAccess(req.user, ps.projectId);

  const submission = await prisma.submission.create({
    data: {
      projectStageId: id,
      submittedById: req.user.id,
      note: data.note,
      fileUrl: data.fileUrl,
    },
  });
  res.status(201).json({ submission });
}
