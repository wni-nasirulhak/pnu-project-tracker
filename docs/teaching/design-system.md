# Design System & UI Guideline

> โครงสร้าง UI ของโปรเจคนี้ — **นักศึกษาทุกกลุ่มยึดเอกสารนี้** เพื่อให้หน้าตาทั้งระบบไปทางเดียวกัน
> โค้ดจริงอยู่ที่ [frontend/src/styles.css](../../frontend/src/styles.css) · font โหลดใน [frontend/index.html](../../frontend/index.html)

---

## 1. ปรัชญา (อ่านก่อน)

1. **Token-first** — ห้าม hardcode สี/ระยะ/ขนาดในหน้า ใช้ `var(--...)` เสมอ
   เปลี่ยนธีมทั้งระบบ = แก้ token ที่เดียว (ดู dark mode เป็นตัวอย่าง)
2. **ใช้ class ที่มีก่อนสร้างใหม่** — มี component สำเร็จให้แล้ว (ดูข้อ 4) ต่อยอด อย่าเขียนสไตล์ซ้ำ
3. **สถานะสื่อด้วยสี + ข้อความ ไม่ใช่สีอย่างเดียว** (a11y) — badge มีทั้งสีและตัวอักษร
4. **เรียบ สะอาด อ่านง่าย** — นี่คือเครื่องมือทำงาน (productivity tool) ไม่ใช่ landing page อย่าใส่ effect เยอะ

> สไตล์รวม: light, calm, trustworthy · สีหลัก indigo `#2563eb` · มุมโค้งนุ่ม · เงาบาง · micro-interaction 160ms

---

## 2. ทำไมใช้ font IBM Plex Sans Thai

UI ผสมไทย+อังกฤษ — font ต้องรองรับ **ทั้งสองภาษาในตัวเดียว** ไม่งั้นไทยกับอังกฤษจะคนละทรง
`IBM Plex Sans Thai` ครอบทั้งไทย+Latin + อ่านง่ายบนจอ → ใช้ family เดียวทั้งแอปผ่าน `var(--font-sans)`

> 🎓 บทเรียน: เวลาเลือก font เสมอเช็คว่า **รองรับภาษาที่ใช้จริงไหม** (font academic อังกฤษสวย ๆ ส่วนใหญ่ไม่มี glyph ไทย)

---

## 3. Tokens (ตัวแปรที่ใช้ได้)

| กลุ่ม | ตัวแปร | ใช้ตอน |
|---|---|---|
| สีหลัก | `--color-primary`, `--color-primary-hover`, `--color-primary-soft` | ปุ่ม/ลิงก์/ไฮไลต์ |
| สื่อความหมาย | `--color-danger`, `--color-success` | ลบ/อันตราย, สำเร็จ |
| พื้น/ตัวอักษร | `--bg`, `--surface`, `--surface-2`, `--text`, `--text-muted`, `--border`, `--border-strong` | พื้นหลัง/การ์ด/ข้อความ/เส้นขอบ |
| ระยะ (4/8) | `--space-1` … `--space-7` (4→48px) | padding / margin / gap |
| ตัวอักษร | `--text-xs` … `--text-3xl`, `--weight-medium/semibold/bold` | ขนาด/น้ำหนัก |
| มุมโค้ง | `--radius-sm`, `--radius`, `--radius-lg`, `--radius-full` | border-radius |
| เงา | `--shadow-sm/md/lg` | ยกระดับการ์ด/modal (ใช้ scale นี้ อย่าสุ่มเอง) |
| อื่น | `--transition` (160ms), `--ring`, `--z-nav/dropdown/modal` | animation / focus / ชั้นซ้อน |

ตัวอย่างเขียน CSS เพิ่มที่ถูกต้อง:
```css
.my-thing {
  padding: var(--space-4);
  border-radius: var(--radius);
  box-shadow: var(--shadow-sm);
  color: var(--text);            /* ✅ ใช้ token */
}
/* ❌ อย่าทำ: padding: 16px; color: #1f2430;  (hardcode → dark mode พัง) */
```

---

## 4. Status Colors — ผูกกับ state machine

แต่ละ status ของ stage มีสีกำหนดไว้แล้ว ใช้ผ่าน attribute **`data-status`** (ค่าตรงกับ enum จาก backend เป๊ะ)

| status | ความหมาย | สี |
|---|---|---|
| `NOT_STARTED` | ยังไม่เริ่ม | เทา (neutral) |
| `IN_PROGRESS` | กำลังทำ | น้ำเงิน |
| `SUBMITTED` | ส่งแล้ว รอตรวจ | เหลือง/อำพัน |
| `APPROVED` | ผ่าน | เขียว |
| `NEEDS_REVISION` | ตีกลับ | แดง |
| `ACTIVE` / `COMPLETED` / `ON_HOLD` | สถานะโปรเจค | น้ำเงิน / เขียว / เทา |

วิธีใช้ (ได้สีอัตโนมัติ ไม่ต้อง if-else):
```jsx
<span className="badge" data-status={ps.status}>{label(ps.status)}</span>

// timeline dot ก็ระบายตาม status ได้
<span className="timeline-dot" data-status={ps.status} />
```
> ทำ helper แปลง enum → ป้ายไทย (`label()`) ครั้งเดียว reuse ทุกหน้า — อย่าเขียนคำไทยซ้ำหลายที่

---

## 5. Component Classes (มีให้แล้ว — ใช้เลย)

| Component | Class | ตัวอย่าง |
|---|---|---|
| ปุ่ม | `<button>` (=primary), `.ghost` `.danger` `.success` `.sm` `.btn-block` | `<button className="ghost sm">ยกเลิก</button>` |
| การ์ด | `.card`, `.card-title`, `.card-hover` | กล่องเนื้อหา / การ์ดคลิกได้ |
| ฟอร์ม | `<label>`+`<input>`, `.field-hint`, `.field-error` | input มี focus ring ให้แล้ว |
| ตาราง | `.table`, `.table--hover` | hover ไฮไลต์แถว |
| ป้าย | `.badge` + `data-status` | สถานะ |
| แจ้งเตือน | `.callout` `.callout--info/success/danger` | กล่องข้อความสี |
| Kanban (G1) | `.board`, `.board-col`, `.board-col-head`, `.board-card` | บอร์ดเลื่อนแนวนอน |
| Timeline (G5) | `.timeline`, `.timeline-step`, `.timeline-dot` | ไทม์ไลน์แนวตั้ง |
| Progress | `.progress` > `.progress-bar` | แถบความคืบหน้า |
| ว่าง | `.empty` | "ยังไม่มีข้อมูล" |
| โหลด | `.spinner`, `.skeleton` | สถานะกำลังโหลด |
| Layout | `.page-head`, `.stack`, `.row`, `.row-between`, `.grid .grid-cards` | จัดวาง |

ตัวอย่างประกอบร่าง (การ์ดโปรเจคใน grid):
```jsx
<div className="grid grid-cards">
  {projects.map((p) => (
    <article className="card card-hover" key={p.id}>
      <div className="card-title">
        <h3>{p.title}</h3>
        <span className="badge" data-status={p.overallStatus}>{p.overallStatus}</span>
      </div>
      <p className="muted small">{p.description}</p>
    </article>
  ))}
</div>
```

ตัวอย่าง Kanban column (G1):
```jsx
<div className="board">
  {stages.map((s) => (
    <section className="board-col" key={s.id}>
      <header className="board-col-head">
        <span>{s.name}</span>
        <span className="badge">{count[s.id] ?? 0}</span>
      </header>
      {cardsOf(s.id).map((p) => (
        <article className="board-card card-hover" key={p.id}>{p.title}</article>
      ))}
    </section>
  ))}
</div>
```

---

## 6. กฎ DO / DON'T

| ✅ DO | ❌ DON'T |
|---|---|
| ใช้ `var(--token)` ทุกค่า | hardcode `#hex` / `16px` ในหน้า |
| reuse class ที่มี | เขียน CSS ใหม่ทับของเดิม |
| ปุ่มหลัก 1 อันต่อหน้าจอ (primary) ที่เหลือ `.ghost` | ปุ่มสีเข้มเต็มหน้า แย่งกันเด่น |
| ทุก input มี `<label>` | ใช้ placeholder แทน label |
| แสดง loading (`.spinner`/`.skeleton`) + empty (`.empty`) + error | โหลดอยู่แต่จอว่าง / error เงียบ |
| สถานะ = สี + ข้อความ | สื่อด้วยสีอย่างเดียว (คนตาบอดสีมองไม่ออก) |
| ใช้ SVG icon (Lucide/Heroicons) | ใช้ emoji เป็นไอคอนปุ่ม/เมนู |
| ปุ่ม/ลิงก์กดได้ สูง ≥ 40px | target เล็กจิ๋วกดยากบนมือถือ |

---

## 7. Accessibility Checklist (ก่อนเปิด PR)

- [ ] ข้อความ contrast พอ (ใช้ `--text` บน `--surface` ผ่านอยู่แล้ว — อย่าเอา muted ไปทำ body)
- [ ] กด Tab แล้วเห็น focus ring ทุก element ที่กดได้ (มี `:focus-visible` ให้แล้ว — **ห้ามลบ**)
- [ ] icon-only button มี `aria-label`
- [ ] รูปมี `alt`
- [ ] หัวข้อไล่ลำดับ h1 → h2 → h3 ไม่ข้าม
- [ ] ลองย่อจอ 375px — ไม่มี scroll แนวนอน (board ให้เลื่อนในตัวมันเอง)
- [ ] เปิด `prefers-reduced-motion` แล้ว animation ไม่กระตุก (จัดการให้แล้วใน CSS)

---

## 8. Dark Mode (โบนัส / stretch)

ทุก component อ้าง token หมด → dark mode = แค่สลับค่า token
ลองเลย: เปิด DevTools ตั้ง `<html data-theme="dark">` ทั้งแอปเปลี่ยนเป็นมืดทันที

> งาน stretch: เพิ่มปุ่ม toggle (เก็บค่าใน `localStorage`, set `document.documentElement.dataset.theme`)
> = ตัวอย่างจริงว่า "ทำไม token ถึงสำคัญ"

---

## 9. ใช้ AI กับ design system นี้ยังไง

แปะส่วนหัวของ `styles.css` (โซน tokens) ให้ AI ดู แล้วสั่ง:

```
นี่คือ design token + component class ในโปรเจคฉัน (แปะ styles.css ส่วน tokens + รายการ class)
ช่วยสร้าง <component> โดย:
- ใช้เฉพาะ class/token ที่มีอยู่ ห้ามสร้าง CSS ใหม่ถ้าเลี่ยงได้
- ห้าม hardcode สี/ระยะ ใช้ var(--...)
- สถานะใช้ data-status, ปุ่มกดได้ ≥40px, มี loading/empty/error state
```

> เทคนิคเดียวกับ [prompt-cheatsheet.md](prompt-cheatsheet.md) หัวข้อ 2 — "ทำตามไฟล์ที่ฉันแปะ"
