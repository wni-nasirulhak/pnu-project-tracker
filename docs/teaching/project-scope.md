# Project Scope & Competition Brief

> โจทย์รวมของ workshop — **ทุกกลุ่มได้ repo + scope เดียวกัน** ทำให้ครบ แล้วแข่งกันด้วย "ของที่เพิ่มเอง"
> อาจารย์ตัดสินกลุ่มที่ได้คะแนนเยอะสุด ([scoring-sheet.md](scoring-sheet.md))

---

## 1. หัวข้อโปรเจค

**Student Project Tracker** — ระบบติดตามความคืบหน้าโปรเจคนักศึกษา
อาจารย์ที่ปรึกษาเปิดมาเห็นทันทีว่าแต่ละโปรเจค "อยู่ขั้นไหน" · นักศึกษาส่งงานเป็น stage · อาจารย์ตรวจ ผ่าน/ตีกลับ

Stack: React + Vite · Express · Prisma + SQLite · JWT · (deploy: Docker)
หัวใจระบบ = **stage state machine** 7 ขั้น (`NOT_STARTED → IN_PROGRESS → SUBMITTED → APPROVED/NEEDS_REVISION`)

ระบบสมบูรณ์ต้องมีอะไรบ้าง (ภาพรวมเต็ม) → [feature-spec.md](feature-spec.md)

---

## 2. กติกาแข่ง (อ่านก่อน)

1. ทุกกลุ่ม **clone repo เดียวกัน** (ระบบทำมาให้ ~95% เหลือช่องว่างไว้)
2. **Part A — Required (ต้องครบ):** ทำให้ระบบครบ scope §3 — เป็น "ด่านผ่านขั้นต่ำ" เหมือนกันทุกกลุ่ม
3. **Part B — Extensions (แข่ง):** เพิ่ม feature เอง (เลือกจาก §4 หรือเสนอเอง) — **นี่คือที่มาของคะแนนแข่ง**
4. **เงื่อนไขสำคัญ:** ต้อง **อธิบายโค้ดที่ทำได้ทุกบรรทัด** (อาจารย์สุ่มถาม) · ใช้ AI ได้แต่ต้องเข้าใจ ([ai-ethics-rubric.md](ai-ethics-rubric.md))
5. ห้ามทำของเดิมพัง — feature ที่มีอยู่ต้องยังทำงาน
6. ตัดสินด้วย [scoring-sheet.md](scoring-sheet.md) — เน้น **คุณภาพ > ปริมาณ**

> เวลา 2 ชม.: Part A ~40 นาที · Part B ~50 นาที · demo+ตัดสิน ~30 นาที ([workshop-plan.md](workshop-plan.md))

---

## 3. Required Scope Checklist (ทุกกลุ่มต้องครบ) ✅

ระบบที่ส่งต้องทำสิ่งเหล่านี้ได้จริง (ส่วนใหญ่คือ "เติมช่องว่าง `TODO(Gn)`" + verify):

- [ ] **Login** ได้ทั้ง 3 roles (student / advisor / admin)
- [ ] **Kanban (อาจารย์):** การ์ดโปรเจคลงคอลัมน์ตาม stage ปัจจุบันถูกต้อง — *เติม `TODO(G1)`*
- [ ] **ส่งงาน + อัปโหลดไฟล์:** แนบไฟล์ส่งได้ และเปิดไฟล์ที่ส่งได้ — *เติม `TODO(G2)`*
- [ ] **Comment thread:** แสดงชื่อผู้เขียน + ป้ายสีตาม decision (ผ่าน/ตีกลับ/ความเห็น) — *เติม `TODO(G3)`*
- [ ] **กระดิ่งแจ้งเตือน:** เลข unread ขึ้นถูก คลิกอ่านแล้วลด — *เติม `TODO(G4)`*
- [ ] **Progress bar (นักศึกษา):** % ความคืบหน้าถูกต้อง — *เติม `TODO(G5)`*
- [ ] **Reports:** การ์ด % เสร็จ + กราฟต่อ stage + export CSV — *เติม `TODO(G6)`*
- [ ] **Flow ครบวงจร:** student ส่งงาน → advisor approve/ตีกลับ → student ได้แจ้งเตือน → timeline เลื่อน
- [ ] **Admin:** จัดการผู้ใช้ / ภาคเรียน / stage template ได้

> วิธีหา + เติมช่องว่างทั้ง 6 (มีตัวอย่างพี่เลี้ยง + เฉลยแนวทางในโค้ด) → [workshop-tasks.md](workshop-tasks.md)
> ทำ Part A ครบ = ได้คะแนน baseline เต็ม (ดู scoring) แต่ยัง **ไม่ชนะ** ถ้าไม่มี Part B

---

## 4. Extension Menu (เพิ่มเอง = แต้มแข่ง) 🏆

เลือกทำกี่อันก็ได้ (เน้นทำให้ "ทำงานจริง + สวย + อธิบายได้" ดีกว่าทำเยอะแต่ครึ่ง ๆ)
ยึด [design-system.md](design-system.md) (token/component เดิม) เสมอ

### ★ ง่าย (~5–10 แต้ม/อัน)
- [ ] **Dark mode toggle** — มี token `data-theme="dark"` อยู่แล้ว เพิ่มปุ่ม + จำค่าใน localStorage
- [ ] **ป้าย/นับถอยหลัง deadline** — แสดง "เหลือ X วัน" หรือ "เลยกำหนด" ใน timeline
- [ ] **Confirm dialog** — ยืนยันก่อน "ตีกลับ" / ก่อนลบ
- [ ] **Loading skeleton** — ใช้ `.skeleton` แทนข้อความ "กำลังโหลด"
- [ ] **แสดงชนิด/ขนาดไฟล์** ในรายการ submission + ไอคอนตามชนิด
- [ ] **ค้นหา/กรอง Kanban** — ตามชื่อโปรเจค / สถานะ / ภาคเรียน

### ★★ กลาง (~10–20 แต้ม/อัน)
- [ ] **หน้า Profile + เปลี่ยนรหัสผ่าน** (เพิ่ม endpoint `PATCH /auth/password`)
- [ ] **แก้/ลบ comment ของตัวเอง** (endpoint + UI, เจ้าของเท่านั้น)
- [ ] **หลายไฟล์ต่อ submission / ลบไฟล์**
- [ ] **อาจารย์สร้างโปรเจค + เพิ่มสมาชิก ผ่าน UI** (API `POST /projects` มีอยู่แล้ว ทำหน้าให้)
- [ ] **นักศึกษาสมัคร + เข้ากลุ่มเอง** (มี `POST /auth/register` อยู่แล้ว)
- [ ] **กราฟ/สถิติเพิ่ม** — เวลาเฉลี่ยต่อ stage, จำนวนต่ออาจารย์, หน้า "งานเลยกำหนด"

### ★★★ ยาก (~20–30 แต้ม/อัน)
- [ ] **Realtime notification** (SSE/WebSocket) แทน polling 30 วิ
- [ ] **Drag-and-drop Kanban** — ลากการ์ดข้ามคอลัมน์ = เรียก transition (เช็ค role/state machine ฝั่ง backend)
- [ ] **Export PDF** รายงาน
- [ ] **@mention / reply** ใน comment thread
- [ ] **เขียน test** (vitest) ให้ state machine หรือ endpoint
- [ ] **Activity log / feed** ต่อโปรเจค (ใครทำอะไรเมื่อไหร่)

### 💡 เสนอเอง
คิด feature เองได้ — **เสนออาจารย์อนุมัติ + ตั้งระดับแต้มตามความยากก่อนเริ่ม**

---

## 5. ส่งงาน

- โค้ดบน branch/PR ของกลุ่ม (หรือ fork) — commit เห็นกระบวนการ
- เขียน **AI Usage note** สั้น ๆ (ใช้ AI ตรงไหน ตัดสินใจอะไรเอง) ตาม [ai-ethics-rubric.md](ai-ethics-rubric.md)
- demo: โชว์ Part A ครบ + Part B ที่เพิ่ม + ตอบคำถามอาจารย์

ดูเกณฑ์คะแนนเต็ม → [scoring-sheet.md](scoring-sheet.md)
