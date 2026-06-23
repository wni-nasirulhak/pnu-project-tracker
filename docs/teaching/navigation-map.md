# Navigation Map — เมนูทั้งโปรแกรม + ใครทำเมนูไหน

> โครงเมนู/หน้าทั้งหมดของระบบ แยกตาม role + ระบุกลุ่มที่รับผิดชอบ
> **เอกสารวางแผนเท่านั้น — ยังไม่ต้องสร้างหน้าตามนี้** ใช้แบ่งงานให้แต่ละกลุ่มเห็นภาพ
> route จริงเพิ่มที่ [frontend/src/App.jsx](../../frontend/src/App.jsx) (nested route ใต้ layout ของแต่ละ role)

---

## 1. Sitemap (ผังเมนูทั้งระบบ)

```
/login ─────────────────────────── เข้าสู่ระบบ            [มีแล้ว · infra]

┌─ STUDENT (role = student) ── /student ───────────────────────────────────┐
│  • โปรเจคของฉัน            /student                  [G5] ← มีโครงแล้ว     │
│      └─ รายละเอียด Stage   /student/stages/:id       [G5 เจ้าของหน้า]      │
│           ├─ ฟอร์มส่งงาน + อัปโหลด                    [G2 เสียบใน]          │
│           └─ Comment thread                          [G3 เสียบใน]          │
│  • 🔔 การแจ้งเตือน         (bell บน topbar)           [G4]                 │
└──────────────────────────────────────────────────────────────────────────┘

┌─ ADVISOR + ADMIN (role = advisor|admin) ── /advisor ─────────────────────┐
│  • ภาพรวม (Kanban)         /advisor                  [G1] ← มีโครงแล้ว     │
│      └─ ตรวจงาน / Stage    /advisor/stages/:id       [shared shell]        │
│           ├─ ปุ่ม approve / needs-revision            [มี API แล้ว]         │
│           └─ Comment thread                          [G3 เสียบใน]          │
│  • รายงาน / สถิติ          /advisor/reports          [G6]                 │
│  • 🔔 การแจ้งเตือน         (bell บน topbar)           [G4]                 │
└──────────────────────────────────────────────────────────────────────────┘

┌─ ADMIN เท่านั้น (superset) ───────────────────────────────────────────────┐
│  • เห็น "ทุกโปรเจค" ในหน้า /advisor (role guard เปิดให้เห็นหมด) [✅ มีแล้ว]  │
│  • จัดการผู้ใช้      /advisor/admin/users   [✅ มีแล้ว]                      │
│  • จัดการภาคเรียน    /advisor/admin/terms   [✅ มีแล้ว]                      │
│  • Stage template   /advisor/admin/stages  [✅ มีแล้ว]                      │
└──────────────────────────────────────────────────────────────────────────┘
```

> `/` = redirect อัตโนมัติตาม role (student → `/student`, advisor/admin → `/advisor`) — มีแล้วใน `RoleHome`

---

## 2. ตารางเมนู → กลุ่ม (ตัดแบ่งงานได้เลย)

| # | เมนู | route | role | กลุ่ม | สถานะ | component แนะนำ ([design-system](design-system.md)) |
|---|---|---|---|---|---|---|
| 1 | เข้าสู่ระบบ | `/login` | public | — (infra) | ✅ มีแล้ว | `.login-card`, form |
| 2 | โปรเจคของฉัน (timeline) | `/student` | student | **G5** | 🟡 มีโครง | `.timeline`, `.progress`, `.badge[data-status]` |
| 3 | รายละเอียด Stage (นศ.) | `/student/stages/:id` | student | **G5** (เจ้าของ) | 🔴 ต้องสร้าง | `.card`, `.stack` |
| 3a | ↳ ฟอร์มส่งงาน + อัปโหลด | (ในหน้า 3) | student | **G2** | 🔴 ต้องสร้าง | `<label>`,`<input>`, `.field-hint` |
| 3b | ↳ Comment thread | (ในหน้า 3) | both | **G3** | 🔴 ต้องสร้าง | `.card`, `.badge[data-status]` |
| 4 | การแจ้งเตือน | bell (topbar) | both | **G4** | 🔴 ต้องสร้าง | `.badge`, dropdown |
| 5 | ภาพรวม (Kanban) | `/advisor` | advisor/admin | **G1** | 🟡 มีโครง | `.board`, `.board-col`, `.board-card` |
| 6 | ตรวจงาน / Stage (อาจารย์) | `/advisor/stages/:id` | advisor/admin | shared + **G3** | 🔴 ต้องสร้าง | `.card`, `button.success/.danger` |
| 7 | รายงาน / สถิติ | `/advisor/reports` | advisor/admin | **G6** | 🔴 ต้องสร้าง | chart, `.grid-cards`, `.table` |
| 8 | จัดการระบบ (users/terms/stages) | `/advisor/admin/*` | admin | (เราสร้างให้) | ✅ มีแล้ว | `.table`, form |

สถานะ: ✅ เสร็จ · 🟡 มีโครงต้องต่อยอด · 🔴 ยังไม่มี ต้องสร้าง · ⚪ ยังไม่อยู่ในสโคป

---

## 3. เมนูแยกตามกลุ่ม (มุมมองกลุ่ม)

| กลุ่ม | เมนู/หน้าที่รับผิดชอบ |
|---|---|
| **G1** | `/advisor` — Kanban dashboard (หน้าหลักอาจารย์) |
| **G2** | ฟอร์มส่งงาน + อัปโหลด (component ในหน้า Stage detail ของนักศึกษา) |
| **G3** | Comment thread (component ในหน้า Stage detail ทั้งฝั่ง นศ. + อาจารย์) |
| **G4** | การแจ้งเตือน — bell + dropdown บน topbar (ทั้ง 2 layout) + ยิง event |
| **G5** | `/student` timeline + **หน้า Stage detail** `/student/stages/:id` (เจ้าของเปลือก ให้ G2/G3 มาเสียบ) |
| **G6** | `/advisor/reports` — รายงาน/สถิติ + export |

> หน้า "ตรวจงาน" ฝั่งอาจารย์ (`/advisor/stages/:id`) ใช้ปุ่ม transition ที่มี API อยู่แล้ว + thread ของ G3
> ถ้าอยากให้ชัด มอบ "เปลือก" หน้านี้ให้ G1 (เจ้าของฝั่งอาจารย์) หรือทำเป็น component กลางใช้ร่วม

---

## 4. เมนู/แถบนำทาง — ใครคุม

เมนูเป็น **sidebar ซ้าย** ผ่าน shared component [`AppShell.jsx`](../../frontend/src/components/AppShell.jsx)
(brand + nav + role อยู่ใน sidebar · bell/user/logout อยู่ topbar ขวา · จอเล็ก sidebar กลายเป็นแถบบนแนวนอน)

แต่ละ layout แค่ส่ง array `links` เข้า AppShell:

```
sidebar (นักศึกษา):  ● Project Tracker     sidebar (อาจารย์):  ● Project Tracker
                     โปรเจคของฉัน                              ภาพรวม
                                                              รายงาน
topbar ขวา (ทั้งคู่):  🔔 แจ้งเตือน · ชื่อ user · [ออกจากระบบ]
```

**กติกาเพิ่มเมนู (กัน conflict):**
- เพิ่มหน้า = เพิ่ม 1 บรรทัดใน array `links` ของ `AdvisorLayout.jsx` / `StudentLayout.jsx` (`{ to, label }`) ไม่ต้องแก้ AppShell
- bell (G4) อยู่ที่ AppShell ที่เดียว — G4 แก้จุดเดียวใช้ได้ทั้ง 2 role
- active state ให้อัตโนมัติด้วย `NavLink` (มี `.side-link.active` ใน styles.css)

---

## 5. วิธีเพิ่มหน้าใหม่ (อ้างอิง pattern เดิม)

route ทั้งหมดอยู่ใน [App.jsx](../../frontend/src/App.jsx) เป็น nested route ใต้ layout ของ role
เพิ่มหน้าใหม่ = เพิ่ม `<Route>` ลูกใต้ layout ที่ใช่ เช่น (ฝั่งนักศึกษา):

```jsx
<Route path="/student" element={<ProtectedRoute roles={["student"]}><StudentLayout/></ProtectedRoute>}>
  <Route index element={<StudentHome />} />
  <Route path="stages/:id" element={<StageDetail />} />   {/* ← G5 เพิ่ม */}
</Route>
```

> role guard มี `ProtectedRoute roles={[...]}` ให้แล้ว — หน้าใหม่ครอบให้ถูก role
> หน้าเฉพาะ admin ใช้ `roles={["admin"]}`

---

ดูงานเต็มของแต่ละกลุ่ม → [group-assignments.md](group-assignments.md) · โครง UI → [design-system.md](design-system.md)
