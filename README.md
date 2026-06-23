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

## ติดตั้งเครื่องมือ (ครั้งแรกครั้งเดียว)

> ไม่อยากลงอะไรเลย? ใช้ **GitHub Codespaces** แทน — เปิด repo บน github กด `Code ▸ Codespaces ▸ Create`
> รอ provision อัตโนมัติ แล้วข้ามไปหัวข้อ "วิธีรัน" ได้เลย (ไม่ต้องลง Node/Git/VS Code)

ต้องมี 3 อย่าง: **Node.js 18+**, **Git**, **VS Code**

### Windows (เปิด PowerShell)

ใช้ `winget` (มากับ Windows 10/11):

```powershell
winget install OpenJS.NodeJS.LTS
winget install Git.Git
winget install Microsoft.VisualStudioCode
```

> ติดตั้งเสร็จ **ปิด-เปิด PowerShell ใหม่** ก่อน (ให้ PATH อัปเดต)

### macOS (เปิด Terminal)

ติดตั้ง Homebrew ก่อน (ถ้ายังไม่มี) แล้วลงทั้ง 3:

```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
brew install node git
brew install --cask visual-studio-code
```

### ตรวจว่าติดตั้งสำเร็จ

```bash
node -v      # ควรขึ้น v18 หรือ v20 ขึ้นไป
npm -v
git --version
code -v      # เปิด VS Code: พิมพ์ code . ในโฟลเดอร์โปรเจค
```

### ดาวน์โหลดเอง (ถ้า winget/brew ใช้ไม่ได้)

- Node.js (LTS): https://nodejs.org/en/download
- Git: https://git-scm.com/downloads
- VS Code: https://code.visualstudio.com/download

> VS Code extension แนะนำ: **ESLint** (`dbaeumer.vscode-eslint`), **Prettier** (`esbenp.prettier-vscode`)

### โหลดโปรเจค

```bash
git clone https://github.com/wni-nasirulhak/pnu-project-tracker
cd pnu-project-tracker
code .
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

## สถานะ & Workshop (โหมดแข่งขัน)

ระบบนี้ **สร้างเสร็จ ~95% และ deploy ได้** (Kanban, file upload, comment thread, notifications, progress
timeline, reports, admin). ใช้สอน **workshop 2 ชม. แบบแข่งขัน**: ทุกกลุ่ม clone repo เดียวกัน →
**Part A** เติม `TODO(G1..G6)` ให้ครบ scope (ด่านขั้นต่ำ) → **Part B** เพิ่ม feature เอง → อาจารย์ตัดสินกลุ่มที่ได้แต้มเยอะสุด

> 📚 **เอกสารการสอนทั้งหมด → [docs/teaching/](docs/teaching/)**
> - [project-scope.md](docs/teaching/project-scope.md) — **โจทย์แข่ง** (scope ต้องครบ + extension menu)
> - [workshop-plan.md](docs/teaching/workshop-plan.md) — แผน 2 ชม.
> - [workshop-tasks.md](docs/teaching/workshop-tasks.md) — Part A: 6 จุดที่ต้องเติม
> - [scoring-sheet.md](docs/teaching/scoring-sheet.md) — ให้คะแนน + จัดอันดับ
> - [deploy.md](docs/teaching/deploy.md) — deploy + ส่งมอบ (VPS + Docker)

ค้น `TODO(G` ใน editor เพื่อดูช่องว่างทั้ง 6 จุด
