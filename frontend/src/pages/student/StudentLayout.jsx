import { Outlet } from "react-router-dom";

import { useAuth } from "../../context/AuthContext.jsx";

export default function StudentLayout() {
  const { user, logout } = useAuth();
  return (
    <div className="app-shell">
      <header className="topbar">
        <strong>Project Tracker · นักศึกษา</strong>
        <div className="topbar-right">
          <span className="muted">{user.name}</span>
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
