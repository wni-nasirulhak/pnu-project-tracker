> ⚠️ **เวอร์ชันขยาย (8 สัปดาห์ build เต็ม) — ไม่ใช้ใน workshop 2 ชม.**
> สำหรับ workshop ที่ใช้จริง ดู [workshop-plan.md](workshop-plan.md) + [workshop-tasks.md](workshop-tasks.md)
> ไฟล์นี้เก็บไว้เป็นไอเดียต่อยอดหลัง workshop (ถ้าจะให้ นศ. build feature เต็มเอง)

# Course Plan — Student Project Tracker

> แผนการสอนเต็มรูปแบบ: ตั้งแต่วันแรกที่ นักศึกษาเปิด repo จนถึง Demo Day
> เป้าหมายของคอร์ส: นักศึกษาต่อยอด starter repo เป็นระบบจริง โดย **ใช้ AI เป็นเครื่องมือ ไม่ใช่คนเขียนแทน**

---

## 1. ภาพรวม (อ่านก่อน)

โปรเจคนี้ **ไม่ได้เริ่มจากศูนย์** — โครงหลักทำงานได้แล้ว:

- ✅ Auth (register / login / JWT) + role guard (admin / advisor / student)
- ✅ Data model ครบ 8 ตาราง (`backend/prisma/schema.prisma`)
- ✅ **Stage state machine** — หัวใจของระบบ (`backend/src/constants.js`)
- ✅ API หลักของ project / stage / transition
- ✅ Seed data (1 advisor, 3 students, 2 โปรเจคตัวอย่าง, 7 stages)

สิ่งที่ **ยังเป็นโครงเปล่า** (= งานของนักศึกษา):

- ❌ Dashboard อาจารย์ยังเป็นตารางธรรมดา (ควรเป็น Kanban)
- ❌ ส่งงานรับแค่ URL string (ยังอัปโหลดไฟล์ไม่ได้)
- ❌ Feedback model มีแล้วแต่ไม่มี comment thread UI
- ❌ Notification model มีแล้วแต่ไม่มี route + UI
- ❌ หน้านักศึกษ ายังไม่มี progress timeline / submission form
- ❌ ไม่มีหน้า report / สถิติ

> 💡 ความตั้งใจในการออกแบบ: starter เป็นแบบ **"ครบพอให้รันได้ แต่ตั้งใจเว้น feature ไว้"**
> นักศึกษาจึงได้ฝึกอ่านโค้ดของจริง + ต่อยอดบน pattern ที่มีอยู่ ไม่ใช่เขียนใหม่ทั้งหมด

---

## 2. แบ่งกลุ่ม — 6 Feature Tracks

แต่ละ feature ที่ขาด = **1 กลุ่ม = 1 branch = 1 ตารางในฐานข้อมูลที่มีอยู่แล้ว**

| กลุ่ม | Feature | ผูกกับ model | น้ำหนัก backend/frontend | ยาก |
|---|---|---|---|---|
| **G1** | Advisor Kanban Dashboard | `Project`, `ProjectStage` | 20 / 80 | ★★☆ |
| **G2** | Submission + File Upload | `Submission` | 60 / 40 | ★★★ |
| **G3** | Feedback / Comment Thread | `Feedback` | 50 / 50 | ★★☆ |
| **G4** | Notification System | `Notification` | 60 / 40 | ★★★ |
| **G5** | Student Progress Timeline | `ProjectStage` | 20 / 80 | ★★☆ |
| **G6** | Reports / Stats / Export (ขั้นสูง) | aggregate ทุกตาราง | 50 / 50 | ★★★★ |

**ทุกกลุ่มทำ full stack** (vertical slice) — ได้ฝึกครบทั้ง backend + frontend ไม่มีกลุ่มไหนทำแต่ CSS

### จัดกลุ่มยังไง

- **ขนาดที่แนะนำ:** 3–4 คน/กลุ่ม → คลาส 18–24 คน = 6 กลุ่มพอดี
- **คลาสเล็ก (< 18):** ตัด G6 ออก (เป็น stretch ของทั้งคลาส) หรือรวม G3+G4
- **คลาสใหญ่ (> 24):** แตก G2 และ G6 เป็น 2 ทีมย่อย (backend team / frontend team) ใช้ API contract เดียวกัน
- **ในแต่ละกลุ่มต้องมี role:** `Lead` (คุม branch + เปิด PR), `Backend`, `Frontend`, `QA/Docs` (1 คนทำได้หลาย role ถ้ากลุ่มเล็ก)

> รายละเอียดงานแต่ละกลุ่ม → [group-assignments.md](group-assignments.md)

---

## 3. ลำดับเวลา (8 สัปดาห์ — ปรับได้)

ปรับจำนวนสัปดาห์ตามคาบจริงได้ หลักคือ **ลำดับ phase** ไม่ใช่จำนวนสัปดาห์

| สัปดาห์ | Phase | ทุกคน/ทุกกลุ่มต้องส่ง |
|---|---|---|
| **0** | **Setup & Orientation** | รันแอปขึ้น + ทำ "code reading quiz" (ข้อ 4) |
| **1** | **Design** | Design doc 1 หน้า/กลุ่ม + อาจารย์เซ็นอนุมัติ API contract |
| **2–3** | **Backend slice** | PR #1: route + validation + role guard + ทดสอบด้วย curl/REST client |
| **4–5** | **Frontend slice** | PR #2: UI ที่เรียก API ของตัวเองได้จริง |
| **6** | **Integration week** | merge ตามลำดับ (ข้อ 6) + แก้ conflict + เชื่อม contract ข้ามกลุ่ม |
| **7** | **Polish & Review** | peer code review + refactor + UI/accessibility pass |
| **8** | **Demo Day** | demo feature end-to-end + reflection การใช้ AI |

### Milestone หลัก (gate — ไม่ผ่านไม่ไปต่อ)

1. **M0 (จบสัปดาห์ 0):** แอปรันได้ทุกเครื่อง + วาด state machine ถูก
2. **M1 (จบสัปดาห์ 1):** API contract อนุมัติแล้ว — กันเขียนผิดทาง
3. **M2 (จบสัปดาห์ 3):** backend merge เข้า main ได้ — ระบบยังรันได้
4. **M3 (จบสัปดาห์ 6):** ทุก feature เชื่อมกันเป็นระบบเดียว
5. **M4 (สัปดาห์ 8):** Demo Day

---

## 4. Phase 0 — Setup & Orientation (สำคัญ อย่าข้าม)

ก่อนแตะ feature ทุกคนต้อง **อ่านโค้ดให้เข้าใจก่อน** ไม่งั้น AI จะพาหลง

### 4.1 ติดตั้งให้รันได้ (ทุกคน ทุกเครื่อง)

ตาม [README หลัก](../../README.md) — สรุป:

```bash
# backend
cd backend && cp .env.example .env && npm install && npm run setup && npm run dev
# frontend (อีก terminal)
cd frontend && npm install && npm run dev
```

เปิด http://localhost:5173 → login `advisor@pnu.ac.th` / `password123` → ต้องเห็นโปรเจคตัวอย่าง

### 4.2 Code Reading Quiz (ส่งเป็นรายคน — กันลอกแบบไม่เข้าใจ)

ตอบจากการอ่านโค้ดจริง (ไม่ใช่เดา):

1. วาด **stage state machine** จาก `backend/src/constants.js` — มีกี่ status, ใคร (role ไหน) เปลี่ยนสถานะไหนได้บ้าง?
2. trace 1 request: กด login → token ไปอยู่ไหน → request ถัดไปแนบ token ยังไง? (ดู `frontend/src/api/client.js`, `backend/src/middleware/auth.js`)
3. เมื่ออาจารย์กด `APPROVED` ที่ stage สุดท้าย เกิดอะไรขึ้นกับ `project.overallStatus`? (ดู `transitionProjectStage`)
4. `assertProjectAccess` กันอะไร? ถ้าลบออกจะเกิดช่องโหว่อะไร? (ดู `backend/src/lib/access.js`)

> 🎯 ผ่าน quiz นี้ = พร้อมต่อยอด ไม่ผ่าน = ยังอ่านโค้ดไม่เข้าใจ ห้ามเริ่มเขียน

---

## 5. Phase 1 — Design (ก่อนเขียนโค้ด)

แต่ละกลุ่มเขียน **Design Doc 1 หน้า** (ใส่ใน PR แรก หรือ `docs/teaching/designs/g{N}.md`) ประกอบด้วย:

1. **API contract** — endpoint ใหม่/ที่แก้: `METHOD /path` · role ที่เข้าถึงได้ · request body · response shape
2. **UI sketch** — วาดมือ/Figma/ascii ก็ได้ ว่าหน้าตาเป็นยังไง
3. **Task list** — แตกเป็น task ย่อย ๆ ที่ commit ได้ทีละอัน
4. **Dependencies** — ต้องรออะไรจากกลุ่มอื่นไหม (ดู integration map ข้อ 7)

> ใช้ [prompt-cheatsheet.md](prompt-cheatsheet.md) หัวข้อ 1 (Analysis & Design) คุยกับ AI
> **กติกา:** สั่ง AI "อย่าเพิ่งเขียนโค้ด ขอแผน + เหตุผลก่อน" — แล้วเอาแผนมาให้อาจารย์อนุมัติ (M1)

---

## 6. Git Workflow

```
main (protected — merge ผ่าน PR เท่านั้น)
 ├── feat/g1-kanban-dashboard
 ├── feat/g2-file-upload
 ├── feat/g3-feedback-thread
 ├── feat/g4-notifications
 ├── feat/g5-progress-timeline
 └── feat/g6-reports
```

**กฎ:**

1. branch ชื่อ `feat/g{N}-<feature>` ตัดจาก `main` ล่าสุดเสมอ
2. commit เล็ก ๆ message สื่อความ (ใช้ cheatsheet หัวข้อ 6)
3. เปิด **PR ไป `main`** — อย่า push ตรงเข้า main
4. PR ต้องมี: ✅ แอปรันได้ ✅ คำอธิบาย "AI แนะนำอะไร / เราตัดสินใจอะไร / ทำไม" (ดู [ai-ethics-rubric.md](ai-ethics-rubric.md))
5. อาจารย์ (หรือ peer) review → ขอแก้/อนุมัติ → **squash merge**
6. `git pull origin main` ก่อนเริ่มงานใหม่ทุกครั้ง — กัน conflict สะสม

> ใช้ branch protection ของ GitHub/GitLab ได้: บังคับ ≥1 approval ก่อน merge

---

## 7. Integration Map — กลุ่มไหนชนกับใคร

จุดสำคัญที่สุดของการสอนเป็นทีม: **ไฟล์/contract ที่หลายกลุ่มแตะ** ต้องตกลงกันก่อน ไม่งั้น merge ชนหนัก

```
                          ┌─────────────────────────────┐
                          │  Stage Detail Page (frontend) │  ← G5 เป็นเจ้าของ "เปลือก" หน้า
                          │  G2 ใส่ฟอร์มส่งงาน             │     G2/G3 มาเสียบ component
                          │  G3 ใส่ comment thread        │
                          └─────────────────────────────┘

  transitionProjectStage / createSubmission (backend controllers)
     └── G4 แทรกการ "ยิง notification" ตรงนี้  ← G4 เป็นเจ้าของ ต้องคุยกับ G2/G3
```

| จุดที่ชน | เจ้าของ | กลุ่มที่มาเสียบ | contract ที่ต้องตกลง |
|---|---|---|---|
| หน้า Stage Detail (frontend) | **G5** | G2 (ฟอร์มส่งงาน), G3 (comment) | G5 ทำ route + layout, เปิด `<slot>` ให้ G2/G3 เอา component มาวาง |
| `transitionProjectStage`, `createSubmission` (backend) | controller เดิม | **G4** แทรก notify, G2 แก้ submission | G4 เพิ่มเป็น "function แยก" แล้วเรียก ไม่เขียนทับ logic เดิม |
| Layout (bell icon ใน header) | **G4** | — | G4 เพิ่ม component ใน `StudentLayout.jsx` / `AdvisorLayout.jsx` |
| `api/client.js` | shared | ทุกกลุ่ม | เพิ่ม method ใหม่ ห้ามแก้ของเดิม |

**กติกาลด conflict:**
- กลุ่มที่แตะไฟล์ shared (controllers เดิม, layouts, `api/client.js`) ให้ **เพิ่ม** ไม่ **เขียนทับ** และ merge เป็นกลุ่มแรก ๆ
- ลำดับ merge แนะนำ: **G5 → G2 → G3 → G4 → G1 → G6** (วางเปลือกหน้าก่อน แล้วค่อยเสียบ component, notification ทีหลังสุดเพราะแตะหลายจุด)

---

## 8. Definition of Done (เกณฑ์ "เสร็จ" ของทุกกลุ่ม)

feature จะถือว่าเสร็จเมื่อครบทุกข้อ:

- [ ] รันแอปจาก `main` หลัง merge แล้ว feature ทำงานได้จริง (ไม่พังของกลุ่มอื่น)
- [ ] backend: route มี role guard (`authRequired` + เช็ค role/`assertProjectAccess`) + validate input ด้วย zod
- [ ] frontend: เรียก API ผ่าน `api()` ใน `api/client.js` (แนบ JWT อัตโนมัติ) + handle loading/error
- [ ] acceptance criteria ในสเปกกลุ่มผ่านครบ (ดู [group-assignments.md](group-assignments.md))
- [ ] PR ผ่าน review + มี reflection การใช้ AI
- [ ] ทุกคนในกลุ่มอธิบายโค้ดส่วนของตัวเองได้ (อาจารย์สุ่มถามใน demo)

---

## 9. Demo Day (สัปดาห์ 8)

- แต่ละกลุ่ม 10 นาที: demo feature **ต่อกันเป็น flow เดียว** (นักศึกษาส่งงาน → อาจารย์เห็นใน Kanban → comment/approve → นักศึกษาได้ notification → timeline เลื่อน → report อัปเดต)
- ตอบคำถาม: "ตรงนี้ AI เขียนหรือคุณเขียน? ทำไมเลือกแบบนี้?"
- ส่ง: branch + PR ที่ merge แล้ว + design doc + reflection

> ให้คะแนนตาม [grading-rubric.md](grading-rubric.md)

---

## 10. สำหรับอาจารย์ — checklist เตรียมสอน

- [ ] ตั้ง remote repo (GitHub/GitLab) + เปิด branch protection บน `main`
- [ ] เพิ่มนักศึกษาทุกคนเป็น collaborator
- [ ] รัน setup เครื่องตัวเอง 1 รอบ ให้แน่ใจว่า seed/migrate ผ่าน
- [ ] แจก [prompt-cheatsheet.md](prompt-cheatsheet.md) (พิมพ์ A4) + ทบทวน [ai-ethics-rubric.md](ai-ethics-rubric.md) วันแรก
- [ ] เตรียม account สำหรับ demo (admin/advisor/student ใน seed)
- [ ] ตัดสินใจจำนวนกลุ่มตามขนาดคลาส (ข้อ 2)
