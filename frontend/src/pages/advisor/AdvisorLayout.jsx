import { Outlet } from "react-router-dom";

import { useAuth } from "../../context/AuthContext.jsx";

export default function AdvisorLayout() {
  const { user, logout } = useAuth();
  return (
    <div className="app-shell">
      <header className="topbar">
        <strong>Project Tracker · อาจารย์</strong>
        <div className="topbar-right">
          <span className="muted">
            {user.name} ({user.role})
          </span>
          <button className="ghost" onClick={logout}>
            ออกจากระบบ
          </button>
        </div>
      </header>
      <main className="content">
        <Outlet />
      </main>
    </div>
  );
}
