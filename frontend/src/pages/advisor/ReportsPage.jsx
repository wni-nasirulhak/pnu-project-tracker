import { useEffect, useState } from "react";

import { api, getToken } from "../../api/client.js";

export default function ReportsPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api("/reports/overview")
      .then(({ overview }) => setData(overview))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  async function downloadCsv() {
    const res = await fetch("/api/reports/overview.csv", {
      headers: { Authorization: `Bearer ${getToken()}` },
    });
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "projects.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  if (loading) return <p className="muted">กำลังโหลด...</p>;
  if (error) return <p className="error">{error}</p>;
  if (!data) return null;

  const maxCount = Math.max(1, ...data.projectsByStage.map((s) => s.count));

  return (
    <div>
      <div className="page-head">
        <h2>รายงาน / สถิติ</h2>
        <button className="ghost sm" type="button" onClick={downloadCsv}>
          ⬇ Export CSV
        </button>
      </div>

      <div className="grid grid-cards" style={{ marginBottom: "1rem" }}>
        <div className="card">
          <div className="muted small">โปรเจคทั้งหมด</div>
          <div style={{ fontSize: "1.875rem", fontWeight: 700 }}>{data.totalProjects}</div>
        </div>
        <div className="card">
          <div className="muted small">กำลังดำเนินการ</div>
          <div style={{ fontSize: "1.875rem", fontWeight: 700, color: "var(--st-in-progress-fg)" }}>
            {data.statusBreakdown.ACTIVE}
          </div>
        </div>
        <div className="card">
          <div className="muted small">เลยกำหนด</div>
          <div style={{ fontSize: "1.875rem", fontWeight: 700, color: "var(--st-revision-fg)" }}>
            {data.overdueCount}
          </div>
        </div>
        <div className="card">
          <div className="muted small">เสร็จสมบูรณ์</div>
          <div style={{ fontSize: "1.875rem", fontWeight: 700, color: "var(--st-approved-fg)" }}>
            {data.completionRate}%
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-title">
          <h3>จำนวนโปรเจคต่อ stage</h3>
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 10, height: 140, paddingTop: 6 }}>
          {data.projectsByStage.map((s) => (
            <div
              key={s.stageId}
              style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 6, height: "100%", justifyContent: "flex-end" }}
              title={`${s.stageName}: ${s.count}`}
            >
              <span className="small" style={{ fontWeight: 600 }}>{s.count}</span>
              <i
                style={{
                  width: "100%",
                  maxWidth: 40,
                  height: `${(s.count / maxCount) * 100}%`,
                  background: "var(--color-primary)",
                  borderRadius: "6px 6px 0 0",
                  display: "block",
                }}
              />
              <span className="muted" style={{ fontSize: 10, textAlign: "center", lineHeight: 1.2 }}>
                {s.stageName.split(" / ")[0]}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
