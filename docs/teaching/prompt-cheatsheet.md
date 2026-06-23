# Prompt Cheatsheet — แยกตามขั้นงาน

> A4 พิมพ์แปะข้างจอได้ · ใช้กับ Claude.ai / Windsurf / Antigravity
> โปรเจค: Student Project Tracker (React + Express + Prisma + SQLite)

AI ตอบดีเท่ากับ context ที่ให้. **prompt สั้นไม่ใช่ prompt ดี — prompt ที่บอก context ครบคือ prompt ดี.**

---

## ✅ Context Checklist — บอกทุกครั้งก่อนถาม

ติ๊กให้ครบก่อนกด Enter:

- [ ] **Stack/เวอร์ชัน** — "Express 4 + Prisma 5 + SQLite, ESM (`type: module`)"
- [ ] **ไฟล์/ที่อยู่** — แปะโค้ดจริง หรือบอก path เช่น `backend/src/controllers/projectStages.controller.js`
- [ ] **เป้าหมาย** — อยากได้อะไร (ไม่ใช่ "ช่วยหน่อย")
- [ ] **ของจริงตอนนี้ vs ที่อยากได้** — expected vs actual
- [ ] **ข้อจำกัด** — "ห้ามเพิ่ม dependency", "ต้องผ่าน role guard เดิม"
- [ ] **error เต็มๆ** — copy stack trace มาทั้งก้อน อย่าเล่าย่อ

---

## 1) วิเคราะห์ + ออกแบบ (Analysis & Design)

**เมื่อไหร่:** ก่อนเขียนโค้ด อยากได้แผน/โครงสร้าง/ทางเลือก

**บอก context:** ฟีเจอร์คืออะไร, data model ที่มี, ข้อจำกัด, ใครใช้

```
ฉันจะทำฟีเจอร์ notification ในโปรเจคนี้
Stack: Express + Prisma (SQLite). มีโมเดล Notification อยู่แล้ว
(fields: userId, message, link, isRead, createdAt).

ช่วยออกแบบ API: ต้องมี endpoint อะไรบ้าง, method, path, ใครเข้าถึงได้
อย่าเพิ่งเขียนโค้ด — ขอเป็น list + เหตุผลก่อน แล้วถามฉัน 2 คำถามที่ยังไม่ชัด
```

> 🔑 **เทคนิค:** สั่ง "อย่าเพิ่งเขียนโค้ด ขอแผนก่อน" — กัน AI พุ่งเขียนผิดทาง

**❌ อย่า:** "ทำ notification ให้หน่อย" (ไม่มี context → ได้ของมั่ว)

---

## 2) เขียนโค้ดใหม่ (Implement)

**เมื่อไหร่:** รู้แล้วว่าจะทำอะไร อยากได้โค้ด

**บอก context:** แปะ pattern เดิมในโปรเจคให้ดู → ขอให้ทำตามสไตล์เดียวกัน

```
นี่คือ controller pattern ในโปรเจคฉัน:
[แปะ projects.controller.js มา]

ช่วยเขียน notifications.controller.js ให้:
- listMyNotifications (GET) — เฉพาะของ req.user.id, เรียง createdAt desc
- markAsRead (PATCH /:id) — ต้องเป็นเจ้าของ ไม่งั้น 403
ใช้ asyncHandler, prisma จาก lib/prisma.js, สไตล์เดียวกับที่ฉันแปะ
```

> 🔑 **เทคนิค:** "ทำตามไฟล์ที่ฉันแปะ" → โค้ดเข้ากับ repo ไม่ต้องแก้สไตล์ทีหลัง

**❌ อย่า:** รับโค้ดที่ใช้ library ที่โปรเจคไม่มี (axios, sequelize ฯลฯ) โดยไม่เช็ค

---

## 3) Debug

**เมื่อไหร่:** มี error / ผลไม่ตรงคาด

**บอก context:** error เต็ม + โค้ดที่เกี่ยว + สิ่งที่ลองแล้ว

```
เรียก POST /api/project-stages/1/transition body {"to":"APPROVED"}
ได้ error นี้:
[แปะ stack trace ทั้งหมด]

โค้ด controller:
[แปะ transitionProjectStage]

ฉันคาดว่า stage จะเลื่อนไปขั้นถัดไป แต่มันไม่เลื่อน
ช่วยหา root cause — อธิบายว่าทำไม ก่อนเสนอวิธีแก้
```

> 🔑 **เทคนิค:** ขอ "root cause + ทำไม" ไม่ใช่แค่ "แก้ให้" → เข้าใจ ไม่ใช่แค่หาย
> 🔑 ถ้า AI เดามั่ว: บอก "นั่นไม่ใช่ปัญหา ฉันเช็คแล้ว X ปกติ" แล้วให้เดาใหม่

**❌ อย่า:** "โค้ดพัง ช่วยหน่อย" โดยไม่แปะ error

---

## 4) Code Review / Refactor

**เมื่อไหร่:** เขียนเสร็จ ก่อน commit/merge

```
รีวิวโค้ดนี้ก่อนฉัน commit:
[แปะ diff หรือไฟล์]

เช็ค: security (role guard ครบไหม), edge case ที่ลืม,
naming, ความซ้ำซ้อนกับโค้ดเดิม
ไม่ต้องชม — บอกเฉพาะที่ควรแก้ เรียงตามความสำคัญ
```

> 🔑 **เทคนิค:** "ไม่ต้องชม บอกเฉพาะที่ควรแก้" → review ตรงประเด็น

---

## 5) เขียน Test

```
เขียน test สำหรับ state machine ใน constants.js (canTransition)
ครอบ: transition ที่ถูกต้อง, ที่ผิด (IN_PROGRESS -> APPROVED ต้อง false),
และ status ที่ไม่มีในตาราง
บอกด้วยว่าจะรัน test runner ตัวไหน (โปรเจคยังไม่มี test setup)
```

---

## 6) Commit message / เอกสาร

```
เขียน commit message (Conventional Commits) จาก diff นี้:
[แปะ diff]
subject สั้น ≤50 ตัว, body บอก "ทำไม" ถ้าไม่ชัดจากโค้ด
```

---

## 🧭 หลักรวม

| ทำ | ไม่ทำ |
|---|---|
| ให้ context ครบ (stack, ไฟล์, error) | "ช่วยหน่อย" ลอยๆ |
| ขอแผนก่อนโค้ด | ให้เขียนรวดเดียวยาวๆ |
| ขอ "ทำไม" ไม่ใช่แค่ "แก้" | รับคำตอบโดยไม่เข้าใจ |
| บอก AI เมื่อมันเดาผิด แล้วลองใหม่ | เชื่อ AI 100% |
| เช็คว่า library/API มีจริงในโปรเจค | copy รันเลย |

> ดู [ai-ethics-rubric.md](ai-ethics-rubric.md) — ใช้ AI ได้แค่ไหนถึงไม่ผิดกติกา
