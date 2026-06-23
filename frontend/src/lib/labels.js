// Thai labels for backend enum values. One place, reused by every page.
export const STATUS_LABEL = {
  NOT_STARTED: "ยังไม่เริ่ม",
  IN_PROGRESS: "กำลังทำ",
  SUBMITTED: "รอตรวจ",
  APPROVED: "ผ่าน",
  NEEDS_REVISION: "ตีกลับ",
  ACTIVE: "กำลังดำเนินการ",
  COMPLETED: "เสร็จสมบูรณ์",
  ON_HOLD: "พักไว้",
  COMMENT: "ความเห็น",
};

export const labelStatus = (s) => STATUS_LABEL[s] || s;
