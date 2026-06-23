import AppShell from "../../components/AppShell.jsx";
import { useAuth } from "../../context/AuthContext.jsx";

// Menu for the advisor/admin area. Admins get extra "manage" links.
export default function AdvisorLayout() {
  const { user } = useAuth();

  const links = [
    { to: "/advisor", label: "ภาพรวม", end: true },
    { to: "/advisor/reports", label: "รายงาน" },
    { to: "/advisor/brief", label: "โจทย์ & คะแนน" },
  ];

  if (user.role === "admin") {
    links.push(
      { to: "/advisor/admin/users", label: "ผู้ใช้" },
      { to: "/advisor/admin/terms", label: "ภาคเรียน" },
      { to: "/advisor/admin/stages", label: "Stage template" }
    );
  }

  return <AppShell roleLabel={user.role === "admin" ? "ผู้ดูแลระบบ" : "อาจารย์"} links={links} />;
}
