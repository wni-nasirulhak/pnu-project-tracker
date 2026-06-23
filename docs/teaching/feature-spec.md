# Feature Spec — ระบบมีอะไรบ้าง (ฉบับเกือบเสร็จ)

> สเปกระบบที่ส่งมอบ — สร้างไว้ ~95% เหลือช่องว่างเล็ก ๆ 6 จุดให้ workshop เติม
> สถานะ: ✅ เสร็จ · ◑ เสร็จ-เหลือช่องว่าง 1 จุด (กลุ่ม)

---

## Roles & เมนู

| Role | เข้าถึง | เมนู |
|---|---|---|
| **student** | โปรเจคที่ตัวเองเป็นสมาชิก | โปรเจคของฉัน (timeline), รายละเอียด stage, แจ้งเตือน |
| **advisor** | โปรเจคที่ตัวเองดูแล | ภาพรวม (Kanban), ตรวจงาน, รายงาน, แจ้งเตือน |
| **admin** | ทุกโปรเจค + จัดการระบบ | ทุกอย่างของ advisor + ผู้ใช้/ภาคเรียน/stage template |

---

## Features

### 1. Auth + Roles ✅
JWT login, 3 roles, route guard (`authRequired`, `requireRole`), เข้าถึงโปรเจคตามสิทธิ์ (`assertProjectAccess`).

### 2. Stage pipeline (state machine) ✅
7 ขั้น · `NOT_STARTED→IN_PROGRESS→SUBMITTED→APPROVED/NEEDS_REVISION` · approve แล้วเลื่อนขั้นอัตโนมัติ · ขั้นสุดท้าย approve = โปรเจค COMPLETED.

### 3. Advisor Kanban ◑ (G1)
หน้า `/advisor` · คอลัมน์ = 7 stage · การ์ด = โปรเจคใต้ stage ปัจจุบัน · คลิกการ์ด → ตรวจงาน.
*ช่องว่าง G1: filter การ์ดลงคอลัมน์.*

### 4. File upload ส่งงาน ◑ (G2)
`/student/stages/:id` · ฟอร์ม note + ไฟล์ (multer, ≤10MB, เสิร์ฟที่ `/uploads`).
*ช่องว่าง G2: ผูก `req.file` → `fileUrl` (backend 1 บรรทัด).*

### 5. Comment thread ◑ (G3)
คอมโพเนนต์ `FeedbackThread` ใช้ทั้งฝั่ง นศ. + อาจารย์ · feedback จาก approve/ตีกลับ โผล่ใน thread เดียวกัน.
*ช่องว่าง G3: แสดงชื่อผู้เขียน + ป้ายสี decision.*

### 6. Notifications ◑ (G4)
กระดิ่ง + dropdown บน topbar · poll ทุก 30 วิ · ยิงอัตโนมัติเมื่อ: ส่งงาน, approve, ตีกลับ, มี comment · mark read / read-all.
*ช่องว่าง G4: นับจำนวนที่ยังไม่อ่าน (badge แดง).*

### 7. Student progress timeline ◑ (G5)
`/student` · timeline 7 ขั้น + สีสถานะ + แถบ % + deadline · ปุ่ม transition ตามสิทธิ์ (เริ่มทำ/ส่งงาน/ส่งใหม่).
*ช่องว่าง G5: คำนวณ % ความคืบหน้า.*

### 8. Reports / stats ◑ (G6)
`/advisor/reports` · การ์ดสรุป (ทั้งหมด/กำลังทำ/เลยกำหนด/%เสร็จ) + กราฟแท่งต่อ stage + export CSV (admin/advisor).
*ช่องว่าง G6: คำนวณ completionRate (backend 1 บรรทัด).*

### 9. Admin จัดการระบบ ✅
`/advisor/admin/*` (admin เท่านั้น) · จัดการผู้ใช้ (เพิ่ม/เปลี่ยน role) · ภาคเรียน (เพิ่ม/ตั้ง active) · stage template (แก้ชื่อ/ลำดับ).

### 10. Deploy ✅
single Docker image (backend เสิร์ฟ frontend) · `docker compose -f docker-compose.prod.yml` · SQLite + uploads ผ่าน volume · JWT secret บังคับตอน production. ดู [deploy.md](deploy.md).

---

## API เพิ่มจากเดิม

| Method | Path | Role | ใช้โดย |
|---|---|---|---|
| POST | `/api/project-stages/:id/feedback` | member/advisor | G3 |
| GET | `/api/notifications` | any | G4 |
| PATCH | `/api/notifications/:id` · `/read-all` | owner | G4 |
| GET | `/api/reports/overview` · `/overview.csv` | advisor/admin | G6 |
| GET/POST/PATCH | `/api/admin/users` · `/terms` · `/stages/:id` | admin | Admin |
| POST | `/api/project-stages/:id/submissions` (multipart) | member | G2 |

UI ทั้งหมดยึด [design-system.md](design-system.md) · เมนู [navigation-map.md](navigation-map.md)
