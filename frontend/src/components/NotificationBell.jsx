import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import { api } from "../api/client.js";

// Bell + dropdown in the top bar. Polls every 30s. (G4 fills the unread count.)
export default function NotificationBell() {
  const [items, setItems] = useState([]);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const ref = useRef(null);

  async function load() {
    try {
      const { notifications } = await api("/notifications");
      setItems(notifications);
    } catch {
      /* ignore — bell is non-critical */
    }
  }

  useEffect(() => {
    load();
    const timer = setInterval(load, 30000);
    return () => clearInterval(timer);
  }, []);

  // Close the dropdown when clicking outside it.
  useEffect(() => {
    function onDocClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  // TODO(G4): นับจำนวนการแจ้งเตือนที่ "ยังไม่อ่าน" เพื่อโชว์เลขแดงบนกระดิ่ง
  //   items แต่ละตัวมี field isRead (true = อ่านแล้ว, false = ยังไม่อ่าน)
  //   twin: ที่อื่นในโปรเจคใช้ array.filter(...).length นับของแบบมีเงื่อนไข
  //   เฉลยแนวทาง:  const unreadCount = items.filter((n) => !n.isRead).length;
  let unreadCount = 0;

  async function openItem(n) {
    try {
      if (!n.isRead) await api(`/notifications/${n.id}`, { method: "PATCH" });
    } catch {
      /* ignore */
    }
    setOpen(false);
    await load();
    if (n.link) navigate(n.link);
  }

  async function markAll() {
    try {
      await api("/notifications/read-all", { method: "PATCH" });
    } catch {
      /* ignore */
    }
    await load();
  }

  return (
    <div className="bell-wrap" ref={ref}>
      <button
        className="btn-ghost btn-sm bell"
        type="button"
        aria-label="การแจ้งเตือน"
        onClick={() => setOpen((o) => !o)}
      >
        แจ้งเตือน
        {unreadCount > 0 && <span className="bell-count">{unreadCount}</span>}
      </button>

      {open && (
        <div className="bell-menu">
          <div className="bell-menu-head">
            <strong className="small">การแจ้งเตือน</strong>
            <button className="btn-ghost btn-sm" type="button" onClick={markAll}>
              อ่านทั้งหมด
            </button>
          </div>

          {items.length === 0 && <div className="empty">ยังไม่มีการแจ้งเตือน</div>}

          {items.map((n) => (
            <button
              key={n.id}
              type="button"
              className={"bell-item" + (n.isRead ? "" : " unread")}
              onClick={() => openItem(n)}
            >
              <div className="small">{n.message}</div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
