import { prisma } from "../lib/prisma.js";
import { ROLES, PROJECT_STATUS, STAGE_STATUS } from "../constants.js";

// Advisor sees only their own projects; admin sees all. (Route is advisor/admin only.)
function projectScope(user) {
  if (user.role === ROLES.ADVISOR) return { advisorId: user.id };
  return {}; // admin
}

// GET /api/reports/overview
export async function overview(req, res) {
  const scope = projectScope(req.user);

  const projects = await prisma.project.findMany({
    where: scope,
    select: { id: true, overallStatus: true, currentStageId: true },
  });

  const total = projects.length;
  const completed = projects.filter((p) => p.overallStatus === PROJECT_STATUS.COMPLETED).length;
  const active = projects.filter((p) => p.overallStatus === PROJECT_STATUS.ACTIVE).length;
  const onHold = projects.filter((p) => p.overallStatus === PROJECT_STATUS.ON_HOLD).length;

  // How many projects currently sit on each stage.
  const stages = await prisma.stage.findMany({ orderBy: { orderIndex: "asc" } });
  const projectsByStage = stages.map((s) => ({
    stageId: s.id,
    stageName: s.name,
    count: projects.filter((p) => p.currentStageId === s.id).length,
  }));

  // Stages past their deadline that aren't approved yet.
  const overdueCount = await prisma.projectStage.count({
    where: {
      projectId: { in: projects.map((p) => p.id) },
      deadline: { lt: new Date() },
      status: { not: STAGE_STATUS.APPROVED },
    },
  });

  // TODO(G6): คำนวณ completionRate = เปอร์เซ็นต์โปรเจคที่เสร็จ (COMPLETED)
  //   มีตัวแปรให้แล้ว: total (โปรเจคทั้งหมด), completed (เสร็จแล้ว)
  //   twin: ดู active / onHold ด้านบน นับด้วย .filter().length เหมือนกัน
  //   ระวังหารด้วย 0 ถ้า total = 0
  //   เฉลยแนวทาง:  completionRate = total ? Math.round((completed / total) * 100) : 0;
  let completionRate = 0;

  res.json({
    overview: {
      totalProjects: total,
      statusBreakdown: { ACTIVE: active, COMPLETED: completed, ON_HOLD: onHold },
      projectsByStage,
      overdueCount,
      completionRate,
    },
  });
}

function csvCell(v) {
  const s = String(v ?? "");
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

// GET /api/reports/overview.csv  -> downloadable project list
export async function overviewCsv(req, res) {
  const scope = projectScope(req.user);
  const projects = await prisma.project.findMany({
    where: scope,
    include: {
      advisor: { select: { name: true } },
      currentStage: { select: { name: true } },
      members: { include: { student: { select: { name: true } } } },
    },
    orderBy: { id: "asc" },
  });

  const rows = [["id", "title", "type", "status", "currentStage", "advisor", "members"]];
  for (const p of projects) {
    rows.push([
      p.id,
      p.title,
      p.type,
      p.overallStatus,
      p.currentStage?.name || "",
      p.advisor?.name || "",
      p.members.map((m) => m.student.name).join("; "),
    ]);
  }

  const csv = rows.map((r) => r.map(csvCell).join(",")).join("\n");
  const BOM = "﻿"; // makes Excel read the file as UTF-8 (Thai shows correctly)
  res.setHeader("Content-Type", "text/csv; charset=utf-8");
  res.setHeader("Content-Disposition", 'attachment; filename="projects.csv"');
  res.send(BOM + csv);
}
