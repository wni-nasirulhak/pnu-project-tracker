# Teaching Pack — Student Project Tracker

ชุดเอกสารสำหรับ **อาจารย์** ใช้สอน workshop และ **นักศึกษา** ใช้ทำงาน

โปรเจค = ระบบติดตามความคืบหน้าโปรเจคนักศึกษา (React + Express + Prisma + SQLite)
สถานะ: **สร้างเสร็จ ~95% + deploy ได้** — workshop 2 ชม. ให้ นศ. เติม "ช่องว่าง" 6 จุด

---

## อ่านตามนี้

| # | ไฟล์ | สำหรับใคร | ใช้ตอนไหน |
|---|---|---|---|
| 1 | [project-scope.md](project-scope.md) | ทุกคน | **โจทย์แข่ง** — scope ที่ต้องครบ + extension menu + กติกา |
| 2 | [workshop-plan.md](workshop-plan.md) | อาจารย์ | **แผน workshop 2 ชม.** — timeline แข่ง, เตรียมตัว |
| 3 | [workshop-tasks.md](workshop-tasks.md) | นักศึกษา | **Part A: 6 จุดที่ต้องเติม** ให้ระบบครบ scope (baseline) |
| 4 | [scoring-sheet.md](scoring-sheet.md) | อาจารย์ | **ให้คะแนน + จัดอันดับ** การแข่ง |
| 5 | [feature-spec.md](feature-spec.md) | ทุกคน | ระบบมีอะไรบ้าง (ภาพรวม + API) |
| 6 | [navigation-map.md](navigation-map.md) | ทุกคน | เมนู/หน้าทั้งหมด |
| 7 | [design-system.md](design-system.md) | นักศึกษา | โครงสร้าง UI — token, สี status, component |
| 8 | [prompt-cheatsheet.md](prompt-cheatsheet.md) | นักศึกษา | คุยกับ AI ให้ได้ของดี (พิมพ์แปะข้างจอ) |
| 9 | [ai-ethics-rubric.md](ai-ethics-rubric.md) | ทุกคน | ใช้ AI ได้แค่ไหน |
| 10 | [grading-rubric.md](grading-rubric.md) | อาจารย์ | rubric ทั่วไป (ถ้าไม่จัดแข่ง) |
| 11 | [deploy.md](deploy.md) | อาจารย์ | deploy + ส่งมอบ (VPS + Docker) |

> เวอร์ชันขยาย (8 สัปดาห์ build เต็ม — **ไม่ใช้ใน workshop นี้** เก็บเป็นไอเดียต่อยอด):
> [course-plan.md](course-plan.md) · [group-assignments.md](group-assignments.md)

---

## TL;DR (โหมดแข่งขัน)

- ระบบเกือบเสร็จ ~95% — ทุกกลุ่ม clone repo **เดียวกัน**
- **Part A (required):** เติม `TODO(G1..G6)` ให้ระบบครบ scope = ด่านขั้นต่ำ (เหมือนกันทุกกลุ่ม)
- **Part B (แข่ง):** เพิ่ม feature เองจาก extension menu → **อาจารย์ตัดสินกลุ่มที่ได้แต้มเยอะสุด**
- workshop 2 ชม.: orientation → setup (Codespaces) → Part A (40') → Part B (50') → demo+ตัดสิน
- โจทย์เต็ม → [project-scope.md](project-scope.md) · ให้คะแนน → [scoring-sheet.md](scoring-sheet.md)
