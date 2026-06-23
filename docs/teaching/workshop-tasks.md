# Workshop Tasks — Part A: Required Baseline (ทุกกลุ่มทำครบ 6 จุด)

> นี่คือ **ด่านผ่านขั้นต่ำของการแข่ง** ([project-scope.md](project-scope.md)) — ทุกกลุ่มเริ่ม repo เดียวกัน
> ต้องเติม `TODO(G1..G6)` ให้ครบเพื่อให้ระบบครบ scope แล้วค่อยไปทำ **Part B: Extensions** (ที่แข่งกัน)
> ทุกจุด: ไฟล์เดียว · มี `TODO(Gn)` · มี "ตัวอย่างพี่เลี้ยง (twin)" + "เฉลยแนวทาง" ในโค้ด · เห็นผลในจอทันที
> **เติมไม่ทันก็ไม่พัง** — ระบบยังรันได้ (จุดนั้นแค่ขึ้น 0/ว่าง) แต่ได้ baseline ไม่ครบ

วิธีหางาน: ใน editor กด `Ctrl+Shift+F` ค้น `TODO(G` → เจอทั้ง 6 จุด
คุยกับ AI: ใช้ [prompt-cheatsheet.md](prompt-cheatsheet.md) · กติกา [ai-ethics-rubric.md](ai-ethics-rubric.md)

| จุด | feature | แตะ | เวลา |
|---|---|---|---|
| G1 | Kanban อาจารย์ | frontend | ~10 น. |
| G2 | อัปโหลดไฟล์ | **backend** 1 บรรทัด | ~10 น. |
| G3 | comment thread | frontend | ~10 น. |
| G4 | กระดิ่งแจ้งเตือน | frontend | ~5 น. |
| G5 | progress bar | frontend | ~5 น. |
| G6 | รายงาน % เสร็จ | **backend** 1 บรรทัด | ~5 น. |

> 2 จุดแตะ backend (G2, G6) — รัน `npm run dev` ฝั่ง backend ค้างไว้ มันจะ reload เองเมื่อเซฟ
> ครบ 6 จุด (~40 นาที) แล้วไปต่อ Part B → ([project-scope.md §4 Extension Menu](project-scope.md))

---

## G1 — Kanban: เอาการ์ดลงคอลัมน์

- **ไฟล์:** [frontend/src/pages/advisor/AdvisorDashboard.jsx](../../frontend/src/pages/advisor/AdvisorDashboard.jsx)
- **หา:** `TODO(G1)` (ในฟังก์ชัน `projectsInStage`)
- **โจทย์:** ตอนนี้ทุกคอลัมน์ว่าง เพราะฟังก์ชันคืน `[]` — ทำให้คืนเฉพาะโปรเจคที่ stage ปัจจุบัน (`p.currentStageId`) ตรงกับคอลัมน์ (`stageId`)
- **ทำ:** เปลี่ยน `return [];` เป็นการ `filter` (ดู "เฉลยแนวทาง" ใน comment)
- **ทดสอบ:** login `advisor@pnu.ac.th` → หน้าภาพรวม → การ์ดโปรเจคโผล่ใต้คอลัมน์ที่ถูกต้อง คลิกการ์ดไปหน้าตรวจงานได้
- **ถ้าเติมไม่ทัน:** คอลัมน์ว่าง (ระบบไม่พัง)
- **prompt AI:** "นี่ฟังก์ชัน projectsInStage ต้อง filter array `projects` ที่ `p.currentStageId === stageId` เขียน .filter ให้หน่อย (อธิบายด้วย)"

## G2 — อัปโหลดไฟล์: ผูกไฟล์เข้ากับการส่งงาน

- **ไฟล์:** [backend/src/controllers/projectStages.controller.js](../../backend/src/controllers/projectStages.controller.js)
- **หา:** `TODO(G2)` (ในฟังก์ชัน `createSubmission`)
- **โจทย์:** multer เซฟไฟล์ไว้แล้ว (`req.file`) แต่ยังไม่เก็บ path ลง `data.fileUrl` → ไฟล์เลยไม่ผูกกับงาน
- **ทำ:** เพิ่ม 1 บรรทัด ถ้ามี `req.file` ให้ `data.fileUrl = "/uploads/" + req.file.filename` (twin = บรรทัด `note` เหนือมัน)
- **ทดสอบ:** login `student1@pnu.ac.th` → เข้า stage → แนบ PDF กดส่งงาน → รายการส่งงานมีลิงก์ 📎 เปิดไฟล์ได้
- **ถ้าเติมไม่ทัน:** ส่ง note ได้ แต่ไฟล์ไม่ผูก (ระบบไม่พัง)
- **prompt AI:** "ใน createSubmission มี req.file จาก multer อยากเก็บ path ลง data.fileUrl เป็น /uploads/<filename> เขียนบรรทัดให้หน่อย"

## G3 — Comment: แสดงความเห็นให้ครบ

- **ไฟล์:** [frontend/src/components/FeedbackThread.jsx](../../frontend/src/components/FeedbackThread.jsx)
- **หา:** `TODO(G3)` (ในคอมโพเนนต์ `FeedbackItem`)
- **โจทย์:** ตอนนี้แสดงแค่ข้อความ comment — เพิ่ม **ชื่อผู้เขียน** (`item.author.name`) + **ป้ายสีตาม decision** (`<span className="badge" data-status={item.decision}>{labelStatus(item.decision)}</span>`)
- **ทดสอบ:** เข้า stage → พิมพ์ความเห็นกดส่ง → เห็นชื่อ + ป้ายสี (APPROVED เขียว / NEEDS_REVISION แดง / COMMENT เทา)
- **ถ้าเติมไม่ทัน:** เห็นข้อความ comment เฉย ๆ ไม่มีชื่อ/ป้าย (ระบบไม่พัง)
- **prompt AI:** "อยากให้ FeedbackItem แสดงชื่อ item.author.name + badge data-status={item.decision} เหนือข้อความ เขียน JSX ให้ ใช้ class .cmt-head ที่มีอยู่"

## G4 — กระดิ่ง: นับที่ยังไม่อ่าน

- **ไฟล์:** [frontend/src/components/NotificationBell.jsx](../../frontend/src/components/NotificationBell.jsx)
- **หา:** `TODO(G4)`
- **โจทย์:** เลขแดงบนกระดิ่งไม่ขึ้น เพราะ `unreadCount = 0` ตายตัว — นับจาก `items` ที่ `isRead === false`
- **ทำ:** `const unreadCount = items.filter((n) => !n.isRead).length;` (แทนบรรทัด `let unreadCount = 0;`)
- **ทดสอบ:** ให้ `student1` ส่งงาน → login `advisor` อีกแท็บ → กระดิ่งมีเลขแดง คลิกอ่านแล้วเลขลด
- **ถ้าเติมไม่ทัน:** ไม่มีเลขแดง แต่กดดูรายการได้ (ระบบไม่พัง)
- **prompt AI:** "นับสมาชิก array `items` ที่ field isRead เป็น false ด้วย .filter().length"

## G5 — Progress bar: คำนวณ %

- **ไฟล์:** [frontend/src/pages/student/StudentHome.jsx](../../frontend/src/pages/student/StudentHome.jsx)
- **หา:** `TODO(G5)` (ในคอมโพเนนต์ `ProjectProgress`)
- **โจทย์:** แถบความคืบหน้าเป็น 0% เสมอ — คำนวณ `percent` จาก `approved` (ผ่านแล้ว) / `total` (ทั้งหมด) ปัดเศษ ระวังหารศูนย์
- **ทำ:** `const percent = total ? Math.round((approved / total) * 100) : 0;`
- **ทดสอบ:** login `student3@pnu.ac.th` (โปรเจคผ่าน stage 1 แล้ว) → แถบเขียวเต็มตาม % + ตัวเลข %
- **ถ้าเติมไม่ทัน:** แถบ 0% (ระบบไม่พัง)
- **prompt AI:** "มีตัวแปร approved กับ total คำนวณเปอร์เซ็นต์ปัดเศษ กันหารศูนย์ด้วย"

## G6 — รายงาน: % โปรเจคที่เสร็จ

- **ไฟล์:** [backend/src/controllers/reports.controller.js](../../backend/src/controllers/reports.controller.js)
- **หา:** `TODO(G6)` (ในฟังก์ชัน `overview`)
- **โจทย์:** การ์ด "เสร็จสมบูรณ์ %" ขึ้น 0 เสมอ — คำนวณ `completionRate` จาก `completed`/`total` (twin = `active`/`onHold` ที่นับด้วย `.filter().length`)
- **ทำ:** `completionRate = total ? Math.round((completed / total) * 100) : 0;`
- **ทดสอบ:** login `advisor` → หน้ารายงาน → การ์ด "เสร็จสมบูรณ์" ขึ้น % จริง (ลองให้ admin approve โปรเจคจนจบเพื่อเห็นเลขเปลี่ยน)
- **ถ้าเติมไม่ทัน:** การ์ดขึ้น 0% (ระบบไม่พัง)
- **prompt AI:** "มี total กับ completed คำนวณ completionRate เป็นเปอร์เซ็นต์ปัดเศษ กันหารศูนย์"

---

## เช็คก่อนจบ (ทุกกลุ่ม)
- [ ] feature ของกลุ่มทำงานเห็นผลในจอ
- [ ] อธิบายได้ว่าโค้ดที่เติมทำอะไร (อาจารย์สุ่มถาม)
- [ ] commit / เปิด PR (หรืออาจารย์ merge รวม)
