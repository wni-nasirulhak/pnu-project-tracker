import { useEffect, useState } from "react";

// โจทย์ + เกณฑ์ + เครื่องให้คะแนน — ในแอป ไม่ต้องเปิดไฟล์ .md
// (สรุปจาก docs/teaching/project-scope.md + scoring-sheet.md)

const REQUIRED = [
  "Login ได้ 3 roles (student/advisor/admin)",
  "Kanban: การ์ดลงคอลัมน์ถูก (G1)",
  "ส่งงาน + อัปโหลดไฟล์ เปิดไฟล์ได้ (G2)",
  "Comment: ชื่อผู้เขียน + ป้ายสี decision (G3)",
  "กระดิ่ง: เลข unread + อ่านแล้วลด (G4)",
  "Progress bar: % ถูกต้อง (G5)",
  "Reports: % เสร็จ + กราฟ + CSV (G6)",
  "Flow ครบ: ส่งงาน → ตรวจ → แจ้งเตือน → เลื่อนขั้น",
  "Admin: จัดการ user / term / stage",
];

const EXTENSIONS = {
  "★ ง่าย (~5–10)": [
    "Dark mode toggle",
    "ป้าย/นับถอยหลัง deadline",
    "Confirm dialog ก่อนตีกลับ/ลบ",
    "Loading skeleton",
    "แสดงชนิด/ขนาดไฟล์",
    "ค้นหา/กรอง Kanban",
  ],
  "★★ กลาง (~10–20)": [
    "Profile + เปลี่ยนรหัสผ่าน",
    "แก้/ลบ comment ตัวเอง",
    "หลายไฟล์ / ลบไฟล์",
    "อาจารย์สร้างโปรเจคผ่าน UI",
    "นักศึกษาสมัคร + เข้ากลุ่มเอง",
    "กราฟ/สถิติเพิ่ม (เวลาเฉลี่ย/ต่ออาจารย์)",
  ],
  "★★★ ยาก (~20–30)": [
    "Realtime notify (SSE/WebSocket)",
    "Drag-drop Kanban → transition",
    "Export PDF",
    "@mention / reply ใน comment",
    "เขียน test (vitest)",
    "Activity log ต่อโปรเจค",
  ],
};

const KEY = "spt_scores";
const loadSaved = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || [];
  } catch {
    return [];
  }
};
const emptyForm = () => ({
  group: "",
  req: REQUIRED.map(() => false),
  note: "",
  ext: 0,
  quality: 0,
  demo: 0,
});
const clamp = (v, max) => Math.min(max, Math.max(0, Number(v) || 0));

export default function BriefPage() {
  const [form, setForm] = useState(emptyForm());
  const [saved, setSaved] = useState(loadSaved());

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(saved));
  }, [saved]);

  const reqScore = Math.round((form.req.filter(Boolean).length / REQUIRED.length) * 40);
  const extScore = clamp(form.ext, 30);
  const quality = clamp(form.quality, 10);
  const demo = clamp(form.demo, 20);
  const total = reqScore + extScore + quality + demo;

  function toggleReq(i) {
    setForm((f) => ({ ...f, req: f.req.map((v, idx) => (idx === i ? !v : v)) }));
  }
  function save() {
    if (!form.group.trim()) return;
    const row = {
      id: Date.now(),
      group: form.group.trim(),
      reqScore,
      ext: extScore,
      quality,
      demo,
      total,
      note: form.note.trim(),
    };
    // replace if same group name already scored
    setSaved((s) => [...s.filter((r) => r.group !== row.group), row]);
    setForm(emptyForm());
  }
  function remove(id) {
    setSaved((s) => s.filter((r) => r.id !== id));
  }

  const ranked = [...saved].sort((a, b) => b.total - a.total);
  const medal = ["🥇", "🥈", "🥉"];

  return (
    <div>
      <div className="page-head">
        <h2>โจทย์ &amp; เกณฑ์ตัดสิน</h2>
      </div>

      {/* ---- โจทย์ (อ้างอิง) ---- */}
      <details className="card">
        <summary style={{ cursor: "pointer", fontWeight: 600 }}>
          📋 Required scope — ทุกกลุ่มต้องครบ (40 คะแนน)
        </summary>
        <ul className="stack-sm" style={{ margin: "12px 0 0", paddingLeft: 18 }}>
          {REQUIRED.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
      </details>

      <details className="card">
        <summary style={{ cursor: "pointer", fontWeight: 600 }}>
          🏆 Extension menu — เพิ่มเอง = แต้มแข่ง (สูงสุด 30)
        </summary>
        <div style={{ marginTop: 12 }} className="stack-sm">
          {Object.entries(EXTENSIONS).map(([tier, items]) => (
            <div key={tier}>
              <strong className="small">{tier}</strong>
              <div className="muted small">{items.join(" · ")}</div>
            </div>
          ))}
          <div className="muted small">+ เสนอเอง (อาจารย์อนุมัติ + ตั้งแต้มตามความยาก)</div>
        </div>
      </details>

      {/* ---- เครื่องให้คะแนน ---- */}
      <div className="card">
        <div className="card-title">
          <h3>ให้คะแนนกลุ่ม</h3>
          <span className="badge" data-status={total >= 70 ? "APPROVED" : "IN_PROGRESS"}>
            รวม {total}/100
          </span>
        </div>

        <label>
          ชื่อกลุ่ม
          <input
            value={form.group}
            onChange={(e) => setForm({ ...form, group: e.target.value })}
            placeholder="เช่น กลุ่ม 1"
          />
        </label>

        <div style={{ margin: "12px 0" }}>
          <div className="row-between small">
            <strong>Required scope</strong>
            <span className="muted">
              {form.req.filter(Boolean).length}/{REQUIRED.length} → {reqScore}/40
            </span>
          </div>
          <div className="stack-sm" style={{ marginTop: 6 }}>
            {REQUIRED.map((r, i) => (
              <label
                key={r}
                style={{ flexDirection: "row", alignItems: "center", gap: 8, fontWeight: 400 }}
              >
                <input type="checkbox" checked={form.req[i]} onChange={() => toggleReq(i)} style={{ width: "auto" }} />
                <span className="small">{r}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="grid" style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
          <label>
            Extensions (0–30)
            <input type="number" min="0" max="30" value={form.ext} onChange={(e) => setForm({ ...form, ext: e.target.value })} />
          </label>
          <label>
            Code quality (0–10)
            <input type="number" min="0" max="10" value={form.quality} onChange={(e) => setForm({ ...form, quality: e.target.value })} />
          </label>
          <label>
            Demo + อธิบาย + AI (0–20)
            <input type="number" min="0" max="20" value={form.demo} onChange={(e) => setForm({ ...form, demo: e.target.value })} />
          </label>
        </div>

        <label style={{ marginTop: 12 }}>
          โน้ต / feature เด่นที่ทำ
          <input value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} placeholder="เช่น dark mode + drag-drop kanban" />
        </label>

        <div className="row-between" style={{ marginTop: 14 }}>
          <span style={{ fontSize: "1.5rem", fontWeight: 700 }}>{total}/100</span>
          <button type="button" onClick={save} disabled={!form.group.trim()}>
            บันทึกคะแนนกลุ่มนี้
          </button>
        </div>
      </div>

      {/* ---- อันดับ ---- */}
      <div className="card">
        <div className="card-title">
          <h3>อันดับ ({ranked.length} กลุ่ม)</h3>
        </div>
        {ranked.length === 0 && <div className="empty">ยังไม่มีกลุ่มที่ให้คะแนน</div>}
        {ranked.length > 0 && (
          <table className="table table--hover">
            <thead>
              <tr>
                <th>อันดับ</th>
                <th>กลุ่ม</th>
                <th>Req</th>
                <th>Ext</th>
                <th>Qual</th>
                <th>Demo</th>
                <th>รวม</th>
                <th>feature เด่น</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {ranked.map((r, i) => (
                <tr key={r.id}>
                  <td>{medal[i] || i + 1}</td>
                  <td>
                    <strong>{r.group}</strong>
                  </td>
                  <td>{r.reqScore}</td>
                  <td>{r.ext}</td>
                  <td>{r.quality}</td>
                  <td>{r.demo}</td>
                  <td>
                    <span className="badge" data-status={r.total >= 70 ? "APPROVED" : "IN_PROGRESS"}>
                      {r.total}
                    </span>
                  </td>
                  <td className="muted small">{r.note || "—"}</td>
                  <td>
                    <button className="ghost sm" type="button" onClick={() => remove(r.id)}>
                      ลบ
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        <p className="muted small" style={{ marginTop: 8 }}>
          คะแนนเก็บในเครื่องนี้ (localStorage) — เกณฑ์เต็ม: Required 40 + Extensions 30 + Quality 10 + Demo 20
        </p>
      </div>
    </div>
  );
}
