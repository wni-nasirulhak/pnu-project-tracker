import { useCallback, useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { api } from "../../api/client.js";
import { labelStatus } from "../../lib/labels.js";
import FeedbackThread from "../../components/FeedbackThread.jsx";

// Transitions a student may trigger, keyed by the stage's current status.
// (Mirrors the backend state machine; the server enforces it too.)
const STUDENT_ACTIONS = {
  NOT_STARTED: [{ to: "IN_PROGRESS", label: "เริ่มทำ" }],
  IN_PROGRESS: [{ to: "SUBMITTED", label: "ส่งงาน" }],
  NEEDS_REVISION: [
    { to: "IN_PROGRESS", label: "กลับมาแก้ต่อ" },
    { to: "SUBMITTED", label: "ส่งใหม่" },
  ],
};

export default function StageDetail() {
  const { id } = useParams();
  const [ps, setPs] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [note, setNote] = useState("");
  const [file, setFile] = useState(null);
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    try {
      const { projectStage } = await api(`/project-stages/${id}`);
      setPs(projectStage);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    load();
  }, [load]);

  async function doTransition(to) {
    setBusy(true);
    setError("");
    try {
      await api(`/project-stages/${id}/transition`, { method: "POST", body: { to } });
      await load();
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }

  async function submitWork(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const fd = new FormData();
      fd.append("note", note);
      if (file) fd.append("file", file);
      await api(`/project-stages/${id}/submissions`, { method: "POST", body: fd });
      setNote("");
      setFile(null);
      e.target.reset();
      await load();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  if (loading) return <p className="muted">กำลังโหลด...</p>;
  if (error && !ps) return <p className="error">{error}</p>;
  if (!ps) return null;

  const actions = STUDENT_ACTIONS[ps.status] || [];

  return (
    <div>
      <div className="page-head">
        <h2>{ps.stage?.name}</h2>
        <span className="badge" data-status={ps.status}>
          {labelStatus(ps.status)}
        </span>
      </div>
      {error && <p className="field-error">{error}</p>}

      {actions.length > 0 && (
        <div className="card">
          <div className="row wrap">
            {actions.map((a) => (
              <button key={a.to} type="button" disabled={busy} onClick={() => doTransition(a.to)}>
                {a.label}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="card">
        <div className="card-title">
          <h3>ส่งงาน</h3>
        </div>
        <form className="stack" onSubmit={submitWork}>
          <label>
            โน้ตถึงอาจารย์
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="อธิบายงานที่ส่ง…"
            />
          </label>
          <label>
            ไฟล์ (PDF / ZIP / รูป ≤ 10MB)
            <input type="file" onChange={(e) => setFile(e.target.files?.[0] || null)} />
          </label>
          <div>
            <button type="submit" disabled={busy}>
              {busy ? "กำลังส่ง…" : "ส่งงาน"}
            </button>
          </div>
        </form>

        <div className="stack-sm" style={{ marginTop: 12 }}>
          {ps.submissions?.length === 0 && <div className="muted small">ยังไม่มีการส่งงาน</div>}
          {ps.submissions?.map((s) => (
            <div key={s.id} className="row-between small">
              <span>
                {s.note || "(ไม่มีโน้ต)"}{" "}
                {s.fileUrl && (
                  <a href={s.fileUrl} target="_blank" rel="noreferrer">
                    📎 ไฟล์
                  </a>
                )}
              </span>
              <span className="muted">{s.submittedBy?.name}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <div className="card-title">
          <h3>ความเห็น / Feedback</h3>
        </div>
        <FeedbackThread projectStageId={id} feedbacks={ps.feedbacks || []} onPosted={load} />
      </div>
    </div>
  );
}
