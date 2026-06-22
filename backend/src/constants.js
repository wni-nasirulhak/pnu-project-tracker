// Shared constants + the stage state machine.
// Keep these in sync with the String fields documented in prisma/schema.prisma.

export const ROLES = {
  ADMIN: "admin",
  ADVISOR: "advisor",
  STUDENT: "student",
};

export const STAGE_STATUS = {
  NOT_STARTED: "NOT_STARTED",
  IN_PROGRESS: "IN_PROGRESS",
  SUBMITTED: "SUBMITTED",
  APPROVED: "APPROVED",
  NEEDS_REVISION: "NEEDS_REVISION",
};

export const PROJECT_STATUS = {
  ACTIVE: "ACTIVE",
  COMPLETED: "COMPLETED",
  ON_HOLD: "ON_HOLD",
};

export const FEEDBACK_DECISION = {
  APPROVED: "APPROVED",
  NEEDS_REVISION: "NEEDS_REVISION",
  COMMENT: "COMMENT",
};

// Allowed status transitions for a ProjectStage.
// Each key lists the statuses it may move to.
export const STAGE_TRANSITIONS = {
  [STAGE_STATUS.NOT_STARTED]: [STAGE_STATUS.IN_PROGRESS],
  [STAGE_STATUS.IN_PROGRESS]: [STAGE_STATUS.SUBMITTED],
  [STAGE_STATUS.SUBMITTED]: [STAGE_STATUS.APPROVED, STAGE_STATUS.NEEDS_REVISION],
  [STAGE_STATUS.NEEDS_REVISION]: [STAGE_STATUS.IN_PROGRESS, STAGE_STATUS.SUBMITTED],
  [STAGE_STATUS.APPROVED]: [], // terminal for a stage; project advances to next stage
};

export function canTransition(from, to) {
  return (STAGE_TRANSITIONS[from] || []).includes(to);
}

// Default 7-stage template (used by the seed script).
export const DEFAULT_STAGES = [
  { name: "เสนอหัวข้อ / Proposal", description: "เสนอหัวข้อโครงงานและขอบเขต", orderIndex: 1, defaultDurationDays: 14 },
  { name: "ทบทวนวรรณกรรม / Literature Review", description: "ศึกษางานวิจัยและทฤษฎีที่เกี่ยวข้อง", orderIndex: 2, defaultDurationDays: 21 },
  { name: "วิเคราะห์และออกแบบระบบ / Analysis & Design", description: "วิเคราะห์ความต้องการและออกแบบระบบ", orderIndex: 3, defaultDurationDays: 21 },
  { name: "พัฒนาระบบ / Development", description: "พัฒนาระบบตามที่ออกแบบ", orderIndex: 4, defaultDurationDays: 42 },
  { name: "ทดสอบระบบ / Testing", description: "ทดสอบและแก้ไขข้อบกพร่อง", orderIndex: 5, defaultDurationDays: 14 },
  { name: "จัดทำรายงาน / Documentation", description: "จัดทำรูปเล่มและเอกสารประกอบ", orderIndex: 6, defaultDurationDays: 14 },
  { name: "นำเสนอ / สอบป้องกัน / Defense", description: "นำเสนอและสอบป้องกันโครงงาน", orderIndex: 7, defaultDurationDays: 7 },
];
