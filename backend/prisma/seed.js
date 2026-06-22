import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";

import { DEFAULT_STAGES, ROLES, STAGE_STATUS, PROJECT_STATUS } from "../src/constants.js";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  // --- Clean (order matters because of FKs) ---
  await prisma.feedback.deleteMany();
  await prisma.submission.deleteMany();
  await prisma.projectStage.deleteMany();
  await prisma.projectMember.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.project.deleteMany();
  await prisma.stage.deleteMany();
  await prisma.academicTerm.deleteMany();
  await prisma.user.deleteMany();

  // --- Users (password for everyone: "password123") ---
  const passwordHash = await bcrypt.hash("password123", 10);

  const admin = await prisma.user.create({
    data: { name: "Admin", email: "admin@pnu.ac.th", passwordHash, role: ROLES.ADMIN },
  });
  const advisor = await prisma.user.create({
    data: { name: "อ.สมชาย (Advisor)", email: "advisor@pnu.ac.th", passwordHash, role: ROLES.ADVISOR },
  });
  const student1 = await prisma.user.create({
    data: { name: "นักศึกษา A", email: "student1@pnu.ac.th", passwordHash, role: ROLES.STUDENT },
  });
  const student2 = await prisma.user.create({
    data: { name: "นักศึกษา B", email: "student2@pnu.ac.th", passwordHash, role: ROLES.STUDENT },
  });
  const student3 = await prisma.user.create({
    data: { name: "นักศึกษา C", email: "student3@pnu.ac.th", passwordHash, role: ROLES.STUDENT },
  });

  // --- Academic term ---
  const term = await prisma.academicTerm.create({
    data: {
      name: "1/2568",
      startDate: new Date("2025-06-01"),
      endDate: new Date("2025-10-31"),
      isActive: true,
    },
  });

  // --- Stage template (7 stages) ---
  await prisma.stage.createMany({ data: DEFAULT_STAGES });
  const stages = await prisma.stage.findMany({ orderBy: { orderIndex: "asc" } });
  const firstStage = stages[0];

  // --- Sample project (group of 2 students), currently on stage 1 ---
  const project = await prisma.project.create({
    data: {
      title: "ระบบติดตามความคืบหน้าโปรเจคนักศึกษา",
      description: "ตัวอย่างโปรเจคสำหรับทดสอบ stage pipeline",
      type: "SENIOR_PROJECT",
      termId: term.id,
      advisorId: advisor.id,
      currentStageId: firstStage.id,
      overallStatus: PROJECT_STATUS.ACTIVE,
      members: {
        create: [
          { studentId: student1.id, roleInGroup: "leader" },
          { studentId: student2.id, roleInGroup: "member" },
        ],
      },
      stages: {
        create: stages.map((s) => ({
          stageId: s.id,
          status: s.id === firstStage.id ? STAGE_STATUS.IN_PROGRESS : STAGE_STATUS.NOT_STARTED,
          startedAt: s.id === firstStage.id ? new Date() : null,
          deadline: s.id === firstStage.id ? new Date("2025-07-01") : null,
        })),
      },
    },
  });

  // --- A second, single-student project further along (stage 1 approved -> on stage 2) ---
  const project2 = await prisma.project.create({
    data: {
      title: "เว็บแอปจัดการคลังสินค้า (เดี่ยว)",
      description: "ตัวอย่างโปรเจคเดี่ยว ผ่าน stage แรกแล้ว",
      type: "THESIS",
      termId: term.id,
      advisorId: advisor.id,
      currentStageId: stages[1].id,
      overallStatus: PROJECT_STATUS.ACTIVE,
      members: { create: [{ studentId: student3.id, roleInGroup: "leader" }] },
      stages: {
        create: stages.map((s, i) => ({
          stageId: s.id,
          status:
            i === 0
              ? STAGE_STATUS.APPROVED
              : i === 1
              ? STAGE_STATUS.IN_PROGRESS
              : STAGE_STATUS.NOT_STARTED,
          startedAt: i <= 1 ? new Date() : null,
          approvedAt: i === 0 ? new Date() : null,
        })),
      },
    },
  });

  // Feedback example on project2's approved first stage
  const ps2first = await prisma.projectStage.findFirst({
    where: { projectId: project2.id, stageId: firstStage.id },
  });
  await prisma.feedback.create({
    data: {
      projectStageId: ps2first.id,
      authorId: advisor.id,
      comment: "หัวข้อชัดเจน ขอบเขตเหมาะสม ผ่านได้",
      decision: "APPROVED",
    },
  });

  console.log("Seed complete.");
  console.log("\nLogin accounts (password: password123):");
  console.log("  admin@pnu.ac.th    (admin)");
  console.log("  advisor@pnu.ac.th  (advisor)");
  console.log("  student1@pnu.ac.th (student, group leader of project 1)");
  console.log("  student2@pnu.ac.th (student, group member of project 1)");
  console.log("  student3@pnu.ac.th (student, solo project 2)");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
