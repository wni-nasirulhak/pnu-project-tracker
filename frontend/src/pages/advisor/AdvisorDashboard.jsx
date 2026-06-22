import { useEffect, useState } from "react";

import { api } from "../../api/client.js";

// Minimal project list to prove the full stack works end-to-end.
// ASSIGNMENT: replace this with a Kanban board (columns = stages, cards = projects).
export default function AdvisorDashboard() {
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
      <h2>โปรเจคที่ดูแล</h2>

      <div className="callout">
        🧩 <strong>Assignment:</strong> แทนที่ตารางนี้ด้วย Kanban board — คอลัมน์ = stage,
        การ์ด = โปรเจค เห็นทีเดียวรู้ว่าใครติดตรงไหน
      </div>

      <table className="table">
        <thead>
          <tr>
            <th>โปรเจค</th>
            <th>ประเภท</th>
            <th>สมาชิก</th>
            <th>Stage ปัจจุบัน</th>
            <th>สถานะ</th>
          </tr>
        </thead>
        <tbody>
          {projects.map((p) => (
            <tr key={p.id}>
              <td>{p.title}</td>
              <td>{p.type}</td>
              <td>{p.members.map((m) => m.student.name).join(", ")}</td>
              <td>{p.currentStage?.name || "-"}</td>
              <td>
                <span className="badge">{p.overallStatus}</span>
              </td>
            </tr>
          ))}
          {projects.length === 0 && (
            <tr>
              <td colSpan={5} className="muted">
                ยังไม่มีโปรเจค
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
