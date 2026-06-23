> ⚠️ **เวอร์ชันขยาย (build feature เต็มทั้ง 6) — ไม่ใช้ใน workshop 2 ชม.**
> workshop จริงให้ นศ. เติม "ช่องว่างเล็ก ๆ" แทน → ดู [workshop-tasks.md](workshop-tasks.md)
> ไฟล์นี้เก็บไว้เป็นไอเดีย ถ้าจะขยายเป็นคอร์สเต็มหลัง workshop

# Group Assignments — สเปกงานรายกลุ่ม

> 6 กลุ่ม · แต่ละกลุ่ม = 1 feature branch · ทุกกลุ่มทำ full stack
> อ่าน [course-plan.md](course-plan.md) (timeline + git workflow + integration map) ก่อนเริ่ม

**โครงสร้างทุกกลุ่มเหมือนกัน:** เป้าหมาย → ทำไม → ไฟล์ที่แตะ → API → Task list → Acceptance → AI ช่วยตรงไหน/ระวังตรงไหน → Stretch → Dependency

> 🎨 **ทุกกลุ่มที่แตะ UI ยึด [design-system.md](design-system.md)** — ใช้ token + component class ที่มีให้ (button/card/badge+`data-status`/board/timeline/...) ห้าม hardcode สี/ระยะ หรือเขียน CSS ใหม่ทับ

**ของที่ reuse ได้ (ทุกกลุ่มต้องใช้ ห้ามเขียนใหม่):**

| utility | ที่อยู่ | ใช้ทำอะไร |
|---|---|---|
| `api(path, opts)` | `frontend/src/api/client.js` | fetch + แนบ JWT อัตโนมัติ |
| `asyncHandler(fn)` | `backend/src/lib/http.js` | ครอบ controller กัน error หลุด |
| `HttpError(status, msg)` | `backend/src/lib/http.js` | โยน error เป็น JSON สวย ๆ |
| `assertProjectAccess(user, projectId)` | `backend/src/lib/access.js` | กันคนนอกเข้าถึงโปรเจค (403/404) |
| `authRequired`, `requireRole(...)` | `backend/src/middleware/auth.js` | guard ใน route |
| `prisma` | `backend/src/lib/prisma.js` | Prisma client เดียวทั้งแอป |
| zod | (ติดตั้งแล้ว) | validate request body |

---

## G1 — Advisor Kanban Dashboard

**เป้าหมาย:** แทนตารางใน `AdvisorDashboard.jsx` ด้วย Kanban board — คอลัมน์ = 7 stage, การ์ด = โปรเจค วางอยู่ใต้ stage ปัจจุบัน เห็นทีเดียวรู้ว่าใครติดตรงไหน

**ทำไม:** อาจารย์ดูแลหลายโปรเจค ตารางบอกไม่ได้ว่า "ภาพรวมคลาสค้างอยู่ขั้นไหน" — Kanban ตอบได้ใน 1 วินาที

**น้ำหนัก:** frontend-heavy (20/80) — เหมาะกลุ่มที่อยากเน้น UI/UX

### ไฟล์ที่แตะ
- `frontend/src/pages/advisor/AdvisorDashboard.jsx` (เขียนใหม่)
- `frontend/src/styles.css` (เพิ่ม style board/column/card)
- (อาจไม่ต้องแตะ backend — ใช้ `GET /api/projects` + `GET /api/stages` ที่มีอยู่)

### API ที่ใช้ (มีอยู่แล้ว ไม่ต้องสร้าง)
- `GET /api/stages` → 7 stage (ใช้เป็นหัวคอลัมน์ เรียงตาม `orderIndex`)
- `GET /api/projects` → โปรเจคที่อาจารย์ดูแล (มี `currentStage`, `members`, `overallStatus`)

### Task list
1. ดึง stages + projects พร้อมกัน แล้ว group โปรเจคตาม `project.currentStage.id`
2. render คอลัมน์เรียงตาม `orderIndex` แต่ละคอลัมน์โชว์การ์ดของ stage นั้น
3. การ์ดแสดง: ชื่อโปรเจค, สมาชิก, badge `overallStatus`, ป้ายเตือนถ้า `deadline` เลย
4. คลิกการ์ด → ไปหน้า project/stage detail (เชื่อมกับงาน G3/G5)
5. (เลือก) นับจำนวนการ์ดต่อคอลัมน์ + filter ตามภาคเรียน/ประเภท

### Acceptance criteria
- [ ] 7 คอลัมน์เรียงถูกตาม `orderIndex`
- [ ] โปรเจคตัวอย่างจาก seed ปรากฏใต้คอลัมน์ที่ถูกต้อง (โปรเจค 1 อยู่ stage 1, โปรเจค 2 อยู่ stage 2)
- [ ] คอลัมน์ว่างก็ยังแสดงหัวคอลัมน์ (ไม่หาย)
- [ ] โหลด/error state ครบ

### AI ช่วยตรงไหน / ระวังตรงไหน
- ✅ ดี: ขอ layout flex/grid ของ Kanban, ขอวิธี group array ตาม key
- ⚠️ ระวัง: AI อาจแนะนำ lib drag-and-drop หนัก ๆ — **MVP ไม่ต้อง drag** ก็ได้ ถ้าจะทำ drag ค่อยเป็น stretch
- ⚠️ อย่ารับโค้ดที่ fetch ตรงด้วย `fetch()` — ต้องใช้ `api()` เพื่อแนบ JWT

### Stretch
- drag การ์ดข้ามคอลัมน์ = เรียก transition (ต้องเช็ค role + state machine ฝั่ง backend — มีอยู่แล้ว)
- ปุ่ม approve / needs-revision บนการ์ดเลย (ใช้ `POST /api/project-stages/:id/transition`)

### Dependency
- ใช้ปลายทางลิงก์ของ G5 (stage detail page) — ตกลง route ร่วมกัน

---

## G2 — Submission + File Upload

**เป้าหมาย:** ตอนนี้ส่งงานรับแค่ `fileUrl` เป็น string — เพิ่ม **อัปโหลดไฟล์จริง** (multipart) + ฟอร์มส่งงานฝั่งนักศึกษา

**ทำไม:** งานจริงนักศึกษาส่งไฟล์ (PDF/zip/รูป) ไม่ใช่แปะลิงก์

**น้ำหนัก:** backend-heavy (60/40) — เหมาะกลุ่มที่อยากเน้น backend/security

### ไฟล์ที่แตะ
- `backend/src/controllers/projectStages.controller.js` → `createSubmission` (รับไฟล์)
- `backend/src/routes/projectStages.routes.js` (เพิ่ม multer middleware ตรง route ส่งงาน)
- `backend/package.json` (เพิ่ม `multer`)
- `backend/src/app.js` (serve static `/uploads`)
- `frontend/src/pages/student/` (ฟอร์มส่งงาน — เสียบในหน้า stage detail ของ G5)

### API (แก้ของเดิม)
```
POST /api/project-stages/:id/submissions   (member เท่านั้น)
  Content-Type: multipart/form-data
  fields: note (string, optional), file (binary, optional)
  → 201 { submission: { id, note, fileUrl, createdAt } }
```
`fileUrl` เปลี่ยนจาก "ลิงก์ที่ user พิมพ์" เป็น "path ของไฟล์ที่อัปโหลด" เช่น `/uploads/169...-report.pdf`

### Task list
1. `npm install multer` → ตั้ง storage (โฟลเดอร์ `backend/uploads/`, ตั้งชื่อไฟล์กัน collision)
2. ใส่ multer ตรง route `submissions` — **หลัง** `authRequired`
3. แก้ `createSubmission`: ถ้ามี `req.file` → เก็บ path ลง `fileUrl`; ถ้าไม่มีก็รับ note อย่างเดียวได้
4. validate: ชนิดไฟล์ (pdf/zip/png/jpg), ขนาด ≤ 10MB → ไม่ผ่านโยน `HttpError(400, ...)`
5. `app.js`: `app.use("/uploads", express.static(...))` + เพิ่ม `uploads/` ใน `.gitignore`
6. frontend: ฟอร์ม `<input type=file>` + note → ส่งเป็น `FormData` (ระวัง: **อย่า** set `Content-Type` เอง ให้ browser ใส่ boundary)

### Acceptance criteria
- [ ] อัปโหลด PDF แล้วเปิด `fileUrl` ดูไฟล์ได้จริง
- [ ] ไฟล์เกิน 10MB หรือผิดชนิด → 400 พร้อมข้อความชัด
- [ ] คนที่ไม่ใช่ member ของโปรเจค → 403 (ผ่าน `assertProjectAccess`)
- [ ] ส่ง note อย่างเดียวไม่มีไฟล์ ก็ยังได้

### AI ช่วยตรงไหน / ระวังตรงไหน
- ✅ ดี: ตั้งค่า multer storage, validate mimetype/size, ส่ง FormData จาก React
- ⚠️ ระวัง: AI ชอบลืม **`api/client.js` ปัจจุบันใส่ `Content-Type: application/json` เสมอ** → ต้องแก้ให้ข้ามเมื่อ body เป็น FormData (ไม่งั้น upload พัง) — เป็นจุดที่ต้องอ่านโค้ด client เองก่อน
- ⚠️ security: อย่าให้ user กำหนด path ปลายทางเอง (path traversal), อย่า serve ไฟล์นอก `uploads/`

### Stretch
- preview รูป/แสดงไอคอนตามชนิดไฟล์
- หลายไฟล์ต่อ submission (ต้องปรับ schema — คุยกับอาจารย์)

### Dependency
- ฟอร์มไปวางใน stage detail page ของ **G5** — ตกลง props/slot
- **G4** จะ "ยิง notification หาอาจารย์" เมื่อส่งงาน — เผื่อจุดเรียก function ให้ G4

---

## G3 — Feedback / Comment Thread

**เป้าหมาย:** Feedback model มีแล้ว และ transition (approve/needs-revision) สร้าง feedback อัตโนมัติอยู่แล้ว — เพิ่ม **comment thread เต็มรูปแบบ** ให้ทั้งอาจารย์และนักศึกษาคุยกันใต้แต่ละ stage

**ทำไม:** การ approve/ตีกลับต้องมีเหตุผลคุยกันได้ ไม่ใช่แค่กดปุ่ม

**น้ำหนัก:** 50/50

### ไฟล์ที่แตะ
- `backend/src/controllers/projectStages.controller.js` (เพิ่ม `addFeedback`)
- `backend/src/routes/projectStages.routes.js` (เพิ่ม route)
- `frontend/src/pages/` (component comment thread — เสียบในหน้า stage detail ของ G5)

### API (เพิ่มใหม่)
```
GET  /api/project-stages/:id            (มีอยู่แล้ว) → คืน feedbacks อยู่แล้ว (ดู getProjectStage)
POST /api/project-stages/:id/feedback   (member หรือ advisor ของโปรเจคนั้น)
  body: { comment: string, decision?: "COMMENT" }   // decision default = COMMENT
  → 201 { feedback: { id, comment, decision, author, createdAt } }
```
> `APPROVED` / `NEEDS_REVISION` **ไม่** ผ่าน route นี้ — มันถูกสร้างจาก `transition` อยู่แล้ว
> route นี้รับเฉพาะ comment ทั่วไป (decision = `COMMENT`)

### Task list
1. เขียน `addFeedback`: validate `comment` ไม่ว่าง (zod), `assertProjectAccess`, สร้าง `Feedback` decision = COMMENT, authorId = `req.user.id`
2. ผูก route + `authRequired`
3. frontend: ดึง `feedbacks` จาก `getProjectStage` → render เป็น thread (ชื่อ + role + เวลา + comment)
4. แยกสี/ป้ายตาม `decision` (APPROVED เขียว, NEEDS_REVISION แดง, COMMENT เทา)
5. ช่องพิมพ์ comment + ปุ่มส่ง → refresh thread

### Acceptance criteria
- [ ] นักศึกษาและอาจารย์ comment ได้ ขึ้นใน thread ทันที
- [ ] feedback จากการ approve/needs-revision (ที่ระบบสร้างเอง) ก็โผล่ใน thread เดียวกัน เรียงตามเวลา
- [ ] comment ว่าง → 400
- [ ] คนนอกโปรเจค → 403

### AI ช่วยตรงไหน / ระวังตรงไหน
- ✅ ดี: ทำตาม pattern controller เดิม (แปะ `createSubmission` ให้ AI ดูแล้วขอสไตล์เดียวกัน)
- ⚠️ ระวัง: อย่าเผลอให้ route นี้ตั้ง decision เป็น APPROVED/NEEDS_REVISION ได้ — จะข้าม state machine แล้วระบบเพี้ยน

### Stretch
- แก้ไข/ลบ comment ของตัวเอง (เจ้าของเท่านั้น)
- @mention / reply เป็น thread ซ้อน

### Dependency
- วางใน stage detail page ของ **G5**
- **G4** ยิง notification เมื่อมี comment ใหม่

---

## G4 — Notification System

**เป้าหมาย:** Notification model มีแล้วแต่ไม่มี route/UI — สร้างระบบแจ้งเตือน: list, อ่านแล้ว, badge จำนวนที่ยังไม่อ่าน + **ยิง notification เมื่อมีเหตุการณ์สำคัญ**

**ทำไม:** ไม่มีใครนั่งเฝ้าหน้าจอ — ต้องเด้งเตือนเมื่อมีงานเข้า/ถูกตีกลับ

**น้ำหนัก:** backend-heavy (60/40) · **กลุ่มนี้แตะหลายจุดที่สุด — ต้องคุมการ integration ดี**

### ไฟล์ที่แตะ
- `backend/src/controllers/notifications.controller.js` (ใหม่)
- `backend/src/routes/notifications.routes.js` (ใหม่) + mount ใน `app.js`
- `backend/src/lib/notify.js` (ใหม่ — helper สร้าง notification ใช้ซ้ำได้)
- `backend/src/controllers/projectStages.controller.js` (เรียก `notify()` ใน transition + submission)
- `frontend/src/pages/student/StudentLayout.jsx`, `frontend/src/pages/advisor/AdvisorLayout.jsx` (bell + badge)

### API (เพิ่มใหม่)
```
GET   /api/notifications            (any) → ของ req.user.id เท่านั้น เรียง createdAt desc
PATCH /api/notifications/:id/read   (เจ้าของ) → isRead = true
PATCH /api/notifications/read-all   (any) → mark อ่านหมดของ user นี้
```

### เหตุการณ์ที่ต้องยิง notification
| เหตุการณ์ | ใครได้รับ | message ตัวอย่าง |
|---|---|---|
| นักศึกษาส่งงาน (`SUBMITTED`) | อาจารย์ที่ปรึกษา | "นศ. ส่งงาน stage X รอตรวจ" |
| อาจารย์ `APPROVED` | สมาชิกทุกคนในกลุ่ม | "stage X ผ่านแล้ว เลื่อนไป Y" |
| อาจารย์ `NEEDS_REVISION` | สมาชิกทุกคนในกลุ่ม | "stage X ถูกตีกลับ ดู feedback" |
| มี comment ใหม่ (จาก G3) | อีกฝ่าย | "มีความเห็นใหม่ที่ stage X" |

### Task list
1. `notify.js`: `createNotification({ userId, message, link })` — ใช้ prisma
2. controller: `listMine`, `markRead` (เช็คเจ้าของ ไม่ใช่ → 403), `markAllRead`
3. route + `authRequired` + mount `/api/notifications` ใน `app.js`
4. **integration:** ใน `transitionProjectStage` หลัง transaction สำเร็จ → เรียก `notify()` ตามตาราง (หา member ของ project, advisorId)
5. frontend: bell icon ใน layout, poll `GET /api/notifications` ทุก ~30 วิ (หรือกดรีเฟรช), badge นับ `!isRead`, dropdown แสดงรายการ, คลิก → mark read + ไป `link`

### Acceptance criteria
- [ ] นักศึกษาส่งงาน → อาจารย์เห็น badge +1
- [ ] อาจารย์ approve → นักศึกษาทุกคนในกลุ่มได้ notification
- [ ] คลิก notification → `isRead = true` + badge ลด
- [ ] เห็นเฉพาะ notification ของตัวเอง (ลอง login คนอื่นต้องไม่เห็นของกัน)

### AI ช่วยตรงไหน / ระวังตรงไหน
- ✅ ดี: เขียน controller/route ตาม pattern, ทำ polling hook ใน React
- ⚠️ ระวัง: **อย่าให้ notification พังการส่งงาน** — ถ้า `notify()` error ต้องไม่ทำให้ transition ล้ม (ใส่ try/catch รอบการ notify หรือยิงหลัง commit)
- ⚠️ ระวัง: query "member ของ project" ให้ถูก — ส่งหาทุกคนในกลุ่ม ไม่ใช่แค่ leader

### Stretch
- realtime ด้วย SSE/WebSocket แทน polling
- รวม notification ซ้ำ ๆ เป็นกลุ่ม

### Dependency
- **คุยกับ G2 + G3** ว่าจะ hook จุดยิง notification ตรงไหน (ดู integration map ใน course-plan)
- เพิ่ม component ใน layout ที่ G1/G5 อาจแก้ด้วย — ตกลงตำแหน่งใน header

---

## G5 — Student Progress Timeline + Stage Detail

**เป้าหมาย:** หน้านักศึกษาตอนนี้โชว์แค่ stage ปัจจุบัน — สร้าง (1) **progress timeline** 7 ขั้นเห็นว่าอยู่ไหน เหลือกี่ขั้น deadline เมื่อไหร่ และ (2) **หน้า stage detail** ที่นักศึกษากดเปลี่ยนสถานะตาม state machine ได้

**ทำไม:** นักศึกษาต้องเห็นภาพรวมงานตัวเอง + เป็นที่ที่ขับเคลื่อน workflow (เริ่มงาน/ส่งงาน)

**น้ำหนัก:** frontend-heavy (20/80) · **กลุ่มนี้เป็นเจ้าของ "เปลือก" หน้า stage detail ที่ G2/G3 มาเสียบ**

### ไฟล์ที่แตะ
- `frontend/src/pages/student/StudentHome.jsx` (timeline)
- `frontend/src/pages/student/` (หน้า stage detail ใหม่ + route ใน `App.jsx`)
- `frontend/src/styles.css`

### API ที่ใช้ (มีอยู่แล้ว)
- `GET /api/projects/:id/stages` → project_stages เรียงตามลำดับ (status, deadline, ...)
- `GET /api/project-stages/:id` → detail + submissions + feedback
- `POST /api/project-stages/:id/transition` → เปลี่ยนสถานะ (เฉพาะ transition ที่ role student ทำได้)

### Transition ที่นักศึกษากดได้ (จาก state machine)
```
NOT_STARTED  → IN_PROGRESS   ("เริ่มทำ")
IN_PROGRESS  → SUBMITTED      ("ส่งงาน")
NEEDS_REVISION → IN_PROGRESS / SUBMITTED  ("แก้ต่อ" / "ส่งใหม่")
```
> approve/needs-revision เป็นของอาจารย์ — ปุ่มพวกนั้น **ไม่** โชว์ฝั่งนักศึกษา

### Task list
1. `StudentHome`: ดึง stages ของโปรเจค → timeline แนวตั้ง/นอน แสดง status สี + ขั้นปัจจุบัน + % (นับ APPROVED / ทั้งหมด)
2. แสดง deadline + ป้าย "เลยกำหนด" ถ้า `deadline < now` และยังไม่ APPROVED
3. คลิกขั้น → หน้า stage detail
4. stage detail: แสดง submissions + feedback (thread จาก G3) + ฟอร์มส่งงาน (จาก G2)
5. ปุ่ม transition ที่ "ขึ้นเฉพาะอันที่ role student ทำได้จาก status ปัจจุบัน" → เรียก `transition` → refresh
6. handle error 403/409 ให้ข้อความเข้าใจง่าย (เช่น "ขั้นนี้ยังเริ่มไม่ได้")

### Acceptance criteria
- [ ] timeline แสดง 7 ขั้นถูกสี/สถานะตรงกับ DB
- [ ] โปรเจค seed 2 (stage 1 approved, อยู่ stage 2) แสดง % และตำแหน่งถูก
- [ ] กด "เริ่มทำ" บนขั้น NOT_STARTED → status เป็น IN_PROGRESS จริง (เช็คใน DB/refresh)
- [ ] ปุ่มที่ role ทำไม่ได้ ไม่โผล่ (เช่น ไม่มีปุ่ม Approve)

### AI ช่วยตรงไหน / ระวังตรงไหน
- ✅ ดี: ออกแบบ timeline component, map status → สี, คำนวณ %
- ⚠️ ระวัง: อย่า hardcode ปุ่ม transition — อ่าน `STAGE_TRANSITIONS` logic แล้ว derive ปุ่มจาก status ปัจจุบัน (ไม่งั้นกดได้ใน UI แต่ backend เด้ง 409)

### Stretch
- progress bar รวมของโปรเจค + นับวันคงเหลือถึง deadline ขั้นถัดไป
- responsive (มือถือดูได้)

### Dependency
- **เจ้าของ stage detail page** — ตกลง interface ให้ G2 (ฟอร์ม) และ G3 (thread) มาเสียบ
- ลิงก์มาจากการ์ด Kanban ของ **G1**

---

## G6 — Reports / Stats / Export (ขั้นสูง)

**เป้าหมาย:** หน้าสรุปสำหรับ admin/advisor — สถิติภาพรวม + กราฟ + export CSV

**ทำไม:** หัวหน้าสาขา/อาจารย์อยากเห็นภาพรวมทั้งคลาส ไม่ใช่ไล่ดูทีละโปรเจค

**น้ำหนัก:** 50/50 · ★★★★ ยากสุด — เหมาะกลุ่มที่แข็งทั้ง backend + data

### ไฟล์ที่แตะ
- `backend/src/controllers/reports.controller.js` (ใหม่)
- `backend/src/routes/reports.routes.js` (ใหม่) + mount ใน `app.js`
- `frontend/src/pages/advisor/` (หน้า report + กราฟ)

### API (เพิ่มใหม่ — admin/advisor เท่านั้น)
```
GET /api/reports/overview
  → {
      projectsByStage: [{ stageName, count }],        // กี่โปรเจคค้างแต่ละ stage
      statusBreakdown: { ACTIVE, COMPLETED, ON_HOLD },
      overdueCount: number,                            // ProjectStage ที่ deadline เลยและยังไม่ APPROVED
      avgDaysPerStage: [{ stageName, avgDays }],       // จาก startedAt → approvedAt
      completionRate: number
    }
GET /api/reports/overview.csv   → ไฟล์ CSV (Content-Type: text/csv)
```
> advisor เห็นเฉพาะโปรเจคที่ตัวเองดูแล / admin เห็นทั้งหมด — กรองด้วย role เหมือน `GET /api/projects`

### Task list
1. controller: ใช้ prisma `groupBy` / `count` / aggregate ดึงตัวเลขข้างบน
2. คำนวณ avg time per stage จาก `startedAt`/`approvedAt` (ระวัง null)
3. กรองตาม role (advisor → `advisorId = user.id`)
4. route + `requireRole(ADVISOR, ADMIN)`
5. endpoint CSV: แปลง overview เป็น CSV
6. frontend: หน้า report + กราฟแท่ง/วงกลม (เลือก lib เบา ๆ หรือวาด bar ด้วย CSS) + ปุ่ม download CSV

### Acceptance criteria
- [ ] ตัวเลข projectsByStage ตรงกับข้อมูลจริง (ลองนับมือเทียบ seed)
- [ ] advisor เห็นเฉพาะของตัวเอง / admin เห็นหมด / student เรียก → 403
- [ ] overdueCount ถูก (ลองตั้ง deadline ในอดีตแล้วเช็ค)
- [ ] โหลด CSV เปิดใน Excel ได้

### AI ช่วยตรงไหน / ระวังตรงไหน
- ✅ ดี: เขียน prisma aggregate/groupBy, แปลง JSON → CSV, config กราฟ
- ⚠️ ระวัง: avg time ต้องกัน division-by-zero และ stage ที่ยังไม่ approved (null)
- ⚠️ ระวัง: AI อาจ aggregate ในแอปทั้ง ๆ ที่ DB ทำได้ — ถาม "ทำที่ DB ได้ไหม" เพื่อประสิทธิภาพ

### Stretch
- filter ตามภาคเรียน / ช่วงเวลา
- export PDF, กราฟ trend ตามเวลา

### Dependency
- พึ่งข้อมูลจากทุกกลุ่ม (timestamps, deadlines) แต่ใช้ API/field ที่มีอยู่ได้ → **merge เป็นกลุ่มสุดท้าย** หลังทุกอย่างนิ่ง

---

## ตารางสรุป Dependency (ดูเร็ว)

| กลุ่ม | ต้องรอใคร | ใครรอเรา | ไฟล์ shared ที่แตะ |
|---|---|---|---|
| G1 Kanban | ลิงก์ของ G5 | — | `AdvisorDashboard.jsx`, `styles.css` |
| G2 Upload | slot ของ G5 | G4 (hook notify) | `projectStages.controller.js`, `app.js`, `api/client.js` |
| G3 Feedback | slot ของ G5 | G4 (hook notify) | `projectStages.controller.js` |
| G4 Notify | จุด hook จาก G2/G3 | — | controllers เดิม, layouts ทั้งสอง |
| G5 Timeline | — (เริ่มได้เลย) | G1, G2, G3 มาเสียบ | `StudentHome.jsx`, `App.jsx` route |
| G6 Reports | ข้อมูลนิ่งจากทุกกลุ่ม | — | `app.js` (mount route) |

> กลุ่มที่ "เริ่มได้เลยไม่ต้องรอใคร" = **G5** และ backend ของ **G2/G3/G4/G6** → เริ่มขนานกันได้ตั้งแต่สัปดาห์ 2
