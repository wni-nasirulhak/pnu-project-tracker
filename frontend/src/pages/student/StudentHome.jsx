import { useEffect, useState } from "react";

import { api } from "../../api/client.js";

// Minimal view of the student's project + current stage.
// ASSIGNMENT: build the full progress timeline + submission form here.
export default function StudentHome() {
  const [projects, setProjects] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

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
      <h2>โปรเจคของฉัน</h2>

      <div className="callout">
        🧩 <strong>Assignment:</strong> สร้าง progress timeline (เหลือกี่ stage), ฟอร์มส่งงาน
        + อัปโหลดไฟล์ และหน้าอ่าน feedback ต่อ stage
      </div>

      {projects.map((p) => (
        <div className="card" key={p.id}>
          <h3>{p.title}</h3>
          <p className="muted">{p.description}</p>
          <p>
            Stage ปัจจุบัน: <strong>{p.currentStage?.name || "-"}</strong>
          </p>
          <p>
            อาจารย์ที่ปรึกษา: {p.advisor?.name} · ภาคเรียน: {p.term?.name}
          </p>
        </div>
      ))}
      {projects.length === 0 && <p className="muted">ยังไม่มีโปรเจคที่เกี่ยวข้อง</p>}
    </div>
  );
}
