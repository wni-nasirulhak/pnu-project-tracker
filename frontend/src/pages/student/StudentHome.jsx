import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { api } from "../../api/client.js";
import { labelStatus } from "../../lib/labels.js";

function ProjectProgress({ project }) {
  const stages = project.stages || [];
  const total = stages.length;
  const approved = stages.filter((s) => s.status === "APPROVED").length;

  // TODO(G5): คำนวณ percent ความคืบหน้า = (approved / total) * 100 (ปัดเศษ)
  //   มีตัวแปรให้แล้ว: approved (ผ่านแล้วกี่ขั้น), total (ทั้งหมดกี่ขั้น)
  //   ระวัง total = 0 (อย่าหารด้วยศูนย์)
  //   twin: ดูบรรทัด approved ด้านบนที่นับด้วย .filter().length
  //   เฉลยแนวทาง:  const percent = total ? Math.round((approved / total) * 100) : 0;
  const percent = 0;

  return (
    <div className="card">
      <div className="card-title">
        <h3>{project.title}</h3>
        <span className="badge" data-status={project.overallStatus}>
          {labelStatus(project.overallStatus)}
        </span>
      </div>
      <p className="muted small">
        อ.ที่ปรึกษา: {project.advisor?.name} · ภาคเรียน {project.term?.name}
      </p>

      <div className="row-between small" style={{ marginBottom: 6 }}>
        <span>
          ความคืบหน้า {approved}/{total} ขั้น
        </span>
        <span className="muted">{percent}%</span>
      </div>
      <div className="progress" style={{ marginBottom: 16 }}>
        <i className="progress-bar" style={{ width: percent + "%" }} />
      </div>

      <ul className="timeline">
        {stages.map((ps) => (
          <li className="timeline-step" key={ps.id}>
            <span className="timeline-dot" data-status={ps.status} />
            <div className="row-between">
              <Link to={`/student/stages/${ps.id}`}>{ps.stage.name}</Link>
              <span className="badge" data-status={ps.status}>
                {labelStatus(ps.status)}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function StudentHome() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api("/projects")
      .then(({ projects }) => setProjects(projects))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="muted">กำลังโหลด...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div>
      <div className="page-head">
        <h2>โปรเจคของฉัน</h2>
      </div>
      {projects.length === 0 && <div className="empty">ยังไม่มีโปรเจคที่เกี่ยวข้อง</div>}
      {projects.map((p) => (
        <ProjectProgress key={p.id} project={p} />
      ))}
    </div>
  );
}
