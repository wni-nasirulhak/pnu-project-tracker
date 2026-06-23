import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { api } from "../../api/client.js";
import { labelStatus } from "../../lib/labels.js";

// TODO(G1): กรองโปรเจคให้ลงคอลัมน์ตาม "stage ปัจจุบัน"
//   ต้องคืน array ของโปรเจคที่ stage ปัจจุบัน (p.currentStageId) ตรงกับ stageId ของคอลัมน์
//   twin: นึกถึง array.filter(...) — เทียบ p.currentStageId === stageId
//   เฉลยแนวทาง:  return projects.filter((p) => p.currentStageId === stageId);
function projectsInStage(projects, stageId) {
  return []; // ← ช่องว่าง: ตอนนี้ทุกคอลัมน์ยังว่าง
}

// Advisor home: a Kanban board — columns = stages, cards = projects on that stage.
export default function AdvisorDashboard() {
  const [projects, setProjects] = useState([]);
  const [stages, setStages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    Promise.all([api("/stages"), api("/projects")])
      .then(([s, p]) => {
        setStages(s.stages);
        setProjects(p.projects);
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="muted">กำลังโหลด...</p>;
  if (error) return <p className="error">{error}</p>;

  // Open the project's current stage for review.
  function openProject(p) {
    const cur = p.stages?.find((ps) => ps.stageId === p.currentStageId);
    if (cur) navigate(`/advisor/stages/${cur.id}`);
  }

  return (
    <div>
      <div className="page-head">
        <h2>ภาพรวมโปรเจค (Kanban)</h2>
      </div>

      <div className="board">
        {stages.map((s) => {
          const cards = projectsInStage(projects, s.id);
          return (
            <section className="board-col" key={s.id}>
              <header className="board-col-head">
                <span>{s.name}</span>
                <span className="badge">{cards.length}</span>
              </header>

              {cards.map((p) => (
                <article
                  className="board-card card-hover"
                  key={p.id}
                  onClick={() => openProject(p)}
                >
                  <strong className="small">{p.title}</strong>
                  <div className="muted small">
                    {p.members.map((m) => m.student.name).join(", ") || "—"}
                  </div>
                  <span className="badge" data-status={p.overallStatus} style={{ marginTop: 6 }}>
                    {labelStatus(p.overallStatus)}
                  </span>
                </article>
              ))}

              {cards.length === 0 && (
                <div className="muted small" style={{ padding: "4px 2px" }}>
                  —
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
