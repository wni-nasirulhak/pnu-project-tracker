import { useEffect, useState } from "react";

import { api } from "../../api/client.js";

const ROLES = ["student", "advisor", "admin"];
const empty = { name: "", email: "", password: "", role: "student" };

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState(empty);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);

  async function load() {
    try {
      const { users } = await api("/admin/users");
      setUsers(users);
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
    setBusy(true);
    setError("");
    try {
      await api("/admin/users", { method: "POST", body: form });
      setForm(empty);
      await load();
    } catch (e2) {
      setError(e2.message);
    } finally {
      setBusy(false);
    }
  }

  async function changeRole(id, role) {
    try {
      await api(`/admin/users/${id}`, { method: "PATCH", body: { role } });
      await load();
    } catch (e) {
      setError(e.message);
    }
  }

  if (loading) return <p className="muted">กำลังโหลด...</p>;

  return (
    <div>
      <div className="page-head">
        <h2>จัดการผู้ใช้</h2>
      </div>
      {error && <p className="field-error">{error}</p>}

      <div className="card">
        <div className="card-title">
          <h3>เพิ่มผู้ใช้</h3>
        </div>
        <form className="stack" onSubmit={create}>
          <label>
            ชื่อ
            <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          </label>
          <label>
            อีเมล
            <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          </label>
          <label>
            รหัสผ่าน (อย่างน้อย 6 ตัว)
            <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
          </label>
          <label>
            บทบาท
            <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
              {ROLES.map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
          </label>
          <div>
            <button type="submit" disabled={busy}>{busy ? "..." : "เพิ่มผู้ใช้"}</button>
          </div>
        </form>
      </div>

      <table className="table table--hover">
        <thead>
          <tr>
            <th>ชื่อ</th>
            <th>อีเมล</th>
            <th>บทบาท</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>
                <select value={u.role} onChange={(e) => changeRole(u.id, e.target.value)}>
                  {ROLES.map((r) => (
                    <option key={r} value={r}>{r}</option>
                  ))}
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
