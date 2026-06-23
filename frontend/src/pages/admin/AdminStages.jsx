import { useEffect, useState } from "react";

import { api } from "../../api/client.js";

// Edit the shared stage template (name + order). Affects new projects.
export default function AdminStages() {
  const [stages, setStages] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState(null);

  async function load() {
    try {
      const { stages } = await api("/stages");
      setStages(stages);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    load();
  }, []);

  function edit(id, patch) {
    setStages((list) => list.map((s) => (s.id === id ? { ...s, ...patch } : s)));
  }

  async function save(stage) {
    setSavingId(stage.id);
    setError("");
    try {
      await api(`/admin/stages/${stage.id}`, {
        method: "PATCH",
        body: { name: stage.name, orderIndex: Number(stage.orderIndex) },
      });
      await load();
    } catch (e) {
      setError(e.message);
    } finally {
      setSavingId(null);
    }
  }

  if (loading) return <p className="muted">กำลังโหลด...</p>;

  return (
    <div>
      <div className="page-head">
        <h2>Stage template</h2>
      </div>
      {error && <p className="field-error">{error}</p>}
      <p className="muted small">แก้ชื่อ/ลำดับขั้นได้ — มีผลกับโปรเจคที่สร้างใหม่</p>

      <div className="stack">
        {stages.map((s) => (
          <div className="card row wrap" key={s.id}>
            <input
              style={{ width: 70 }}
              type="number"
              value={s.orderIndex}
              onChange={(e) => edit(s.id, { orderIndex: e.target.value })}
            />
            <input
              style={{ flex: 1, minWidth: 200 }}
              value={s.name}
              onChange={(e) => edit(s.id, { name: e.target.value })}
            />
            <button className="ghost sm" type="button" disabled={savingId === s.id} onClick={() => save(s)}>
              {savingId === s.id ? "..." : "บันทึก"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
