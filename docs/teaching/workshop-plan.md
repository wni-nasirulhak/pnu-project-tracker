# Workshop Plan — 2 ชั่วโมง (นักศึกษ ามือใหม่)

> ระบบ **สร้างเสร็จ ~95% และ deploy ได้แล้ว** — workshop นี้ให้ นศ. แต่ละกลุ่ม "เติมจุดสุดท้าย" ของ feature ตัวเอง
> เป้าหมาย: นศ. ได้แตะโค้ดจริง เห็นผลในจอ เข้าใจ pipeline ของระบบ — ภายในเวลาจำกัด ไม่ท่วม

---

## หลักการออกแบบ workshop

1. **ระบบเกือบเสร็จ** — นศ. ไม่ได้สร้างจากศูนย์ แค่เติม "ช่องว่าง" ที่ทำเครื่องหมาย `TODO(Gn)` ไว้
2. **เติมไม่ทันก็ไม่พัง** — ทุกช่องว่างมี fallback ปลอดภัย ระบบยังรัน + ส่งมอบได้เสมอ
3. **เห็นผลทันที** — ทุกงานเปลี่ยนสิ่งที่เห็นบนจอ (การ์ด/เลข/แถบ/ป้าย)
4. **Codespaces** — เปิด browser ก็โค้ดได้ ไม่ต้องลงอะไร (กันเสียเวลา setup)

---

## เตรียมก่อนวัน workshop (อาจารย์)

- [ ] push repo ขึ้น GitHub + เปิด Codespaces ได้
- [ ] deploy ตัวจริงไว้ 1 ตัว (ดู [deploy.md](deploy.md)) → มี URL ไว้ demo ตอน orientation
- [ ] เตรียมบัญชี demo (seed มีให้: admin/advisor/student1-3 รหัส `password123`)
- [ ] แบ่ง 6 กลุ่ม + แจก [project-scope.md](project-scope.md) (**โจทย์เดียวกันทุกกลุ่ม — แข่งกัน**)
- [ ] เตรียม [scoring-sheet.md](scoring-sheet.md) พิมพ์ 1 ใบ/กลุ่ม ไว้ให้คะแนน
- [ ] เปิด [prompt-cheatsheet.md](prompt-cheatsheet.md) + [ai-ethics-rubric.md](ai-ethics-rubric.md) ให้ นศ.

---

## รูปแบบ: การแข่งขัน

ทุกกลุ่ม repo + scope เดียวกัน → **Part A** ทำให้ครบ scope (ด่านขั้นต่ำ) → **Part B** เพิ่ม feature เอง (แข่ง)
→ อาจารย์ตัดสิน. รายละเอียดโจทย์ [project-scope.md](project-scope.md) · เกณฑ์ [scoring-sheet.md](scoring-sheet.md)

## Timeline 2 ชม.

| เวลา | ช่วง | รายละเอียด |
|---|---|---|
| **0:00–0:20** | Orientation | demo แอปที่ deploy แล้ว (URL จริง) · อธิบาย flow + state machine + 3 roles · **อธิบายกติกาแข่ง: Part A required + Part B extensions** · กติกา AI |
| **0:20–0:30** | Setup | เปิด Codespace (provision อัตโนมัติ) → `npm run dev` ทั้ง backend + frontend → login เล่นดูระบบ |
| **0:30–1:10** | **Part A — Required (40 น.)** | ค้น `TODO(G` เติมครบ 6 จุดให้ระบบครบ scope §3 · ดู [workshop-tasks.md](workshop-tasks.md) |
| **1:10–2:00** | **Part B — Extensions (แข่ง)** | เพิ่ม feature จาก [project-scope.md §4](project-scope.md) (หรือเสนอเอง) · เน้นทำงานจริง+อธิบายได้ · อาจารย์/TA เดินช่วย |
| **1:40–1:58** | Demo + ตัดสิน | (คาบเกี่ยว Part B) แต่ละกลุ่มโชว์ required ครบ + extension ที่เพิ่ม · อาจารย์ให้คะแนนตาม scoring-sheet |
| **1:58–2:00** | Wrap | ประกาศผล · AI usage note · ปิด |

> Part A ออกแบบให้เสร็จเร็ว (มีเฉลยแนวทางในโค้ด) เพื่อเหลือเวลา Part B แข่งให้มากสุด
> กลุ่มเร็ว: รีบจบ Part A แล้วทุ่ม Part B · กลุ่มช้า: ขอแค่ Part A ครบก็ได้ baseline

---

## บทบาทในห้อง

- **อาจารย์:** คุม timeline, demo, ตัดสินตอน merge, สุ่มถาม "โค้ดนี้ทำอะไร"
- **TA / ผู้ช่วย:** เดินช่วยตอน build (โดยเฉพาะ 2 กลุ่ม backend G2/G6 — เช็คว่า `npm run dev` backend รันค้าง)
- **นักศึกษา:** อ่านการ์ด → เติม → ทดสอบ → อธิบายได้

---

## Safety net (ทำไมไม่มีทางพังหน้างาน)

- ทุก `TODO(Gn)` มี fallback: ไม่เติม = ขึ้น 0/ว่าง ไม่ error
- นศ. แตะแค่ไฟล์เดียวต่อกลุ่ม — ไม่ชนกัน
- backend แก้แค่ 1 บรรทัด (G2,G6) + Codespaces `node --watch` reload เอง
- ถ้ากลุ่มไหนทำพัง: revert ไฟล์เดียวกลับ ก็ได้ระบบสมบูรณ์คืน

ดูช่องว่างทั้ง 6 + วิธีตรวจผล → [workshop-tasks.md](workshop-tasks.md)
ระบบมีอะไรบ้าง (ภาพรวม) → [feature-spec.md](feature-spec.md)
