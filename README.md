# Student Project Tracker

ระบบติดตามความคืบหน้าโปรเจคนักศึกษา — อาจารย์ที่ปรึกษาเปิดมาแล้วเห็นทันทีว่าแต่ละโปรเจค "อยู่ขั้นตอนไหน"

แต่ละโปรเจคเดินเป็น **stage pipeline** (state machine): นักศึกษาทำงาน → ส่งงาน (`SUBMITTED`) → อาจารย์ตรวจ → ผ่าน (`APPROVED`, เลื่อนขั้น) หรือ ตีกลับ (`NEEDS_REVISION`)

> นี่คือ **Starter Repo** — อาจารย์ scaffold โครงหลัก + auth + stage flow มาให้ครบ นักศึกษาต่อยอดเป็น feature (ดูหัวข้อ Assignments ท้ายไฟล์)

---

## Tech Stack

| ส่วน | เทคโนโลยี |
|---|---|
| Frontend | React 18 + Vite + React Router |
| Backend | Node + Express |
| Database | SQLite ผ่าน Prisma ORM |
| Auth | JWT (Bearer token) + bcrypt |
| Deploy | Docker / docker-compose |

---

## โครงสร้างโปรเจค

```
pnu-project-tracker/
├── backend/                 Express API
│   ├── prisma/
│   │   ├── schema.prisma     data model (users, projects, stages, ...)
│   │   └── seed.js           ข้อมูลตัวอย่าง (advisor, students, projects, 7 stages)
│   └── src/
│       ├── server.js         entry point
│       ├── app.js            express app + route mounting
│       ├── constants.js      roles, stage statuses, STATE MACHINE
│       ├── lib/              prisma client, jwt, http helpers, access control
│       ├── middleware/       authRequired, requireRole
│       ├── routes/           auth, projects, stages, project-stages
│       └── controllers/      logic ของแต่ละ route
└── frontend/                React app
    └── src/
        ├── api/client.js     fetch wrapper (แนบ JWT)
        ├── context/          AuthContext
        ├── components/       ProtectedRoute
        └── pages/            login, advisor/, student/
```

---

## วิธีรัน (Local — แนะนำสำหรับ dev)

ต้องมี Node.js 18+

### 1. Backend

```bash
cd backend
cp .env.example .env          # Windows: copy .env.example .env
npm install
npm run setup                 # prisma generate + migrate + seed
npm run dev                   # API ที่ http://localhost:4000
```

> `npm run setup` รวม `prisma generate`, `prisma migrate dev`, และ seed ในคำสั่งเดียว
> รัน seed ซ้ำเดี่ยวๆ ได้ด้วย `npm run db:seed`

### 2. Frontend (อีก terminal)

```bash
cd frontend
npm install
npm run dev                   # เปิด http://localhost:5173
```

Vite proxy `/api` ไป backend ให้แล้ว ไม่ต้องตั้ง CORS เพิ่ม

---

## วิธีรัน (Docker)

```bash
docker compose up --build
# seed ครั้งแรก (อีก terminal):
docker compose exec backend npm run db:seed
```

- Frontend: http://localhost:5173
- Backend: http://localhost:4000

---

## บัญชีทดสอบ

รหัสผ่านทุกคน: `password123`

| อีเมล | role | หมายเหตุ |
|---|---|---|
| `admin@pnu.ac.th` | admin | เห็นทุกโปรเจค |
| `advisor@pnu.ac.th` | advisor | อาจารย์ที่ปรึกษา 2 โปรเจคตัวอย่าง |
| `student1@pnu.ac.th` | student | หัวหน้ากลุ่ม โปรเจค 1 |
| `student2@pnu.ac.th` | student | สมาชิกกลุ่ม โปรเจค 1 |
| `student3@pnu.ac.th` | student | โปรเจคเดี่ยว 2 |

---

## API หลัก

ทุก route (ยกเว้น register/login) ต้องแนบ header `Authorization: Bearer <token>`

| Method | Path | Role | คำอธิบาย |
|---|---|---|---|
| POST | `/api/auth/register` | - | สมัคร (default role = student) |
| POST | `/api/auth/login` | - | login → `{ user, token }` |
| GET | `/api/auth/me` | any | ข้อมูล user ปัจจุบัน |
| GET | `/api/projects` | any | list (กรองตาม role) |
| POST | `/api/projects` | advisor/admin | สร้างโปรเจค + สร้าง project_stages ครบทุก stage |
| GET | `/api/projects/:id` | member/advisor/admin | รายละเอียด + stages |
| PATCH | `/api/projects/:id` | advisor/admin | แก้ไข |
| DELETE | `/api/projects/:id` | advisor/admin | ลบ |
| GET | `/api/projects/:id/stages` | member/advisor/admin | project_stages เรียงตามลำดับ |
| GET | `/api/stages` | any | stage template (7 ขั้น) |
| GET | `/api/project-stages/:id` | member/advisor/admin | รายละเอียด stage + submissions + feedback |
| POST | `/api/project-stages/:id/transition` | ตาม state machine | **เปลี่ยนสถานะ stage** (หัวใจระบบ) |
| POST | `/api/project-stages/:id/submissions` | member | ส่งงาน (note + fileUrl) |

### State machine (stage status)

```
NOT_STARTED ──(student)──▶ IN_PROGRESS ──(student)──▶ SUBMITTED
                                ▲                          │
                                │                  (advisor) ├──▶ APPROVED  → เลื่อนไป stage ถัดไป
                                └──(student)── NEEDS_REVISION ◀─┘             (stage สุดท้าย → project COMPLETED)
```

ตรรกะอยู่ที่ [`backend/src/constants.js`](backend/src/constants.js) (`STAGE_TRANSITIONS`) และ
[`backend/src/controllers/projectStages.controller.js`](backend/src/controllers/projectStages.controller.js)

ตัวอย่างเรียก transition:

```bash
curl -X POST http://localhost:4000/api/project-stages/1/transition \
  -H "Authorization: Bearer <TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{"to":"SUBMITTED"}'
```

---

## Assignments (ส่วนที่นักศึกษาต่อยอด)

โครงหลักทำงานได้แล้ว แต่ละหัวข้อด้านล่าง = 1 feature branch:

1. **Kanban dashboard ของอาจารย์** — คอลัมน์ = stage, การ์ด = โปรเจค (ตอนนี้เป็นตารางเปล่าใน `AdvisorDashboard.jsx`)
2. **ฟอร์มส่งงาน + อัปโหลดไฟล์** ของนักศึกษา (ตอนนี้ submission รับแค่ URL string — เพิ่ม multipart upload)
3. **ระบบ feedback / comment ต่อ stage** — เธรดความเห็นเต็มรูปแบบ (โมเดล `Feedback` มีให้แล้ว)
4. **ระบบ notification** — โมเดล `Notification` มีให้แล้ว เพิ่ม route + UI แจ้งเตือน
5. **Progress timeline ของนักศึกษา** — แสดงว่าเหลือกี่ stage, deadline แต่ละขั้น (ใน `StudentHome.jsx`)
6. **(ขั้นสูง) รายงาน/สถิติ + export**

ก่อน merge ต้องอธิบายได้ว่า AI suggest อะไร ตัวเองตัดสินใจอะไร ทำไม
