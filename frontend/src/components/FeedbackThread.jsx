import { useState } from "react";

import { api } from "../api/client.js";
import { labelStatus } from "../lib/labels.js";

// One comment in the thread.
function FeedbackItem({ item }) {
  // TODO(G3): แสดง 1 ความเห็นให้ครบ — ตอนนี้โชว์แค่ข้อความ
  //   ข้อมูลใน item: { comment, decision, author: { name, role }, createdAt }
  //   ต้องเพิ่ม: ชื่อผู้เขียน (item.author.name) + ป้ายสีตาม decision
  //   ป้าย: <span className="badge" data-status={item.decision}>{labelStatus(item.decision)}</span>
  //   (APPROVED=เขียว, NEEDS_REVISION=แดง, COMMENT=เทา — ได้สีอัตโนมัติจาก data-status)
  //   twin: โครงด้านล่างแสดงแค่ comment — เพิ่มหัว (ชื่อ + badge) เข้าไป
  return (
    <div className="cmt" data-decision={item.decision}>
      <div className="small">{item.comment}</div>
    </div>
  );
}

// Reusable comment thread, used on both the student StageDetail and advisor StageReview.
// Parent passes the current `feedbacks` and an `onPosted` callback to reload them.
export default function FeedbackThread({ projectStageId, feedbacks = [], onPosted }) {
  const [comment, setComment] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(e) {
    e.preventDefault();
    if (!comment.trim()) return;
    setBusy(true);
    setError("");
    try {
      await api(`/project-stages/${projectStageId}/feedback`, {
        method: "POST",
        body: { comment },
      });
      setComment("");
      onPosted?.();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="stack">
      {feedbacks.length === 0 && <div className="empty">ยังไม่มีความเห็น</div>}
      {feedbacks.map((f) => (
        <FeedbackItem key={f.id} item={f} />
      ))}

      <form className="row" onSubmit={submit}>
        <input
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="เขียนความเห็น…"
        />
        <button className="btn-ghost" type="submit" disabled={busy}>
          {busy ? "..." : "ส่ง"}
        </button>
      </form>
      {error && <p className="field-error">{error}</p>}
    </div>
  );
}
