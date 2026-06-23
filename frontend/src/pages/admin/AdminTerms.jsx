import { useEffect, useState } from "react";

import { api } from "../../api/client.js";

export default function AdminTerms() {
  const [terms, setTerms] = useState([]);
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);

  async function load() {
    try {
      const { terms } = await api("/admin/terms");
      setTerms(terms);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    load();
  }, []);

  async function create(e) {
    e.preventDefault();
    if (!name.trim()) return;
    setBusy(true);
    setError("");
    try {
      await api("/admin/terms", { method: "POST", body: { name } });
      setName("");
      await load();
    } catch (e2) {
      setError(e2.message);
    } finally {
      setBusy(false);
    }
  }

  async function setActive(id) {
    try {
      await api(`/admin/terms/${id}`, { method: "PATCH", body: { isActive: true } });
      await load();
    } catch (e) {
      setError(e.message);
    }
  }

  if (loading) return <p className="muted">กำลังโหลด...</p>;

  return (
    <div>
      <div className="page-head">
        <h2>จัดการภาคเรียน</h2>
      </div>
      {error && <p className="field-error">{error}</p>}

      <div className="card">
        <form className="row" onSubmit={create}>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="เช่น 1/2568" />
          <button type="submit" disabled={busy}>
            เพิ่มภาคเรียน
          </button>
        </form>
      </div>

      <table className="table table--hover">
        <thead>
          <tr>
            <th>ภาคเรียน</th>
            <th>สถานะ</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {terms.map((t) => (
            <tr key={t.id}>
              <td>{t.name}</td>
              <td>
                {t.isActive ? (
                  <span className="badge" data-status="APPROVED">ใช้งานอยู่</span>
                ) : (
                  <span className="badge" data-status="NOT_STARTED">ปิด</span>
                )}
              </td>
              <td>
                {!t.isActive && (
                  <button className="ghost sm" type="button" onClick={() => setActive(t.id)}>
                    ตั้งเป็นปัจจุบัน
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
