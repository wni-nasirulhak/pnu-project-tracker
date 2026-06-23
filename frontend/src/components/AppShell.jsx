import { NavLink, Outlet } from "react-router-dom";

import { useAuth } from "../context/AuthContext.jsx";
import NotificationBell from "./NotificationBell.jsx";

const linkClass = ({ isActive }) => "side-link" + (isActive ? " active" : "");

// Shared app shell: left sidebar (brand + menu) + top bar (user actions) + content.
// `links` = [{ to, label, end? }]. Each role layout passes its own menu.
export default function AppShell({ roleLabel, links }) {
  const { user, logout } = useAuth();

  return (
    <div className="layout">
      <aside className="sidebar">
        <span className="brand">
          <span className="brand-dot" />
          Project Tracker
        </span>

        <nav className="side-nav">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={linkClass}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <span className="muted small sidebar-role">{roleLabel}</span>
      </aside>

      <div className="layout-main">
        <header className="topbar">
          <NotificationBell />
          <span className="muted small">
            {user.name}
            {user.role ? ` (${user.role})` : ""}
          </span>
          <button className="ghost sm" onClick={logout}>
            ออกจากระบบ
          </button>
        </header>

        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
