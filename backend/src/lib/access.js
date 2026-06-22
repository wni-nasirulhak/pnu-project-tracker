import { prisma } from "./prisma.js";
import { ROLES } from "../constants.js";
import { HttpError } from "./http.js";

// Returns true if the user may view/act on the project:
// admin -> any, advisor -> projects they advise, student -> projects they're a member of.
export async function canAccessProject(user, projectId) {
  if (user.role === ROLES.ADMIN) return true;

  const project = await prisma.project.findUnique({
    where: { id: projectId },
    select: { advisorId: true, members: { select: { studentId: true } } },
  });
  if (!project) return false;

  if (user.role === ROLES.ADVISOR) return project.advisorId === user.id;
  if (user.role === ROLES.STUDENT) {
    return project.members.some((m) => m.studentId === user.id);
  }
  return false;
}

// Throws 403/404 if the user cannot access the project.
export async function assertProjectAccess(user, projectId) {
  const project = await prisma.project.findUnique({ where: { id: projectId } });
  if (!project) throw new HttpError(404, "Project not found");
  const ok = await canAccessProject(user, projectId);
  if (!ok) throw new HttpError(403, "You do not have access to this project");
  return project;
}
