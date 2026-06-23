import { useCallback, useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { api } from "../../api/client.js";
import { labelStatus } from "../../lib/labels.js";
import FeedbackThread from "../../components/FeedbackThread.jsx";

// Advisor decisions, keyed by current status.
const ADVISOR_ACTIONS = {
  SUBMITTED: [
    { to: "APPROVED", label: "อนุมัติ (เลื่อนขั้น)", cls: "success" },
    { to: "NEEDS_REVISION", label: "ตีกลับแก้ไข", cls: "danger" },
  ],
};

export default function StageReview() {
  const { id } = useParams();
  const [ps, setPs] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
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

  async function decide(to) {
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

  if (loading) return <p className="muted">กำลังโหลด...</p>;
  if (error && !ps) return <p className="error">{error}</p>;
  if (!ps) return null;

  const actions = ADVISOR_ACTIONS[ps.status] || [];

  return (
    <div>
      <div className="page-head">
        <h2>ตรวจงาน — {ps.stage?.name}</h2>
        <span className="badge" data-status={ps.status}>
          {labelStatus(ps.status)}
        </span>
      </div>
      {error && <p className="field-error">{error}</p>}

      <div className="card">
        <div className="card-title">
          <h3>งานที่ส่ง</h3>
        </div>
        {ps.submissions?.length === 0 && <div className="muted small">ยังไม่มีการส่งงาน</div>}
        {ps.submissions?.map((s) => (
          <div key={s.id} className="row-between small" style={{ marginBottom: 4 }}>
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

        {actions.length > 0 && (
          <div className="row wrap" style={{ marginTop: 12 }}>
            {actions.map((a) => (
              <button key={a.to} className={a.cls} type="button" disabled={busy} onClick={() => decide(a.to)}>
                {a.label}
              </button>
            ))}
          </div>
        )}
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
