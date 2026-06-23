import AppShell from "../../components/AppShell.jsx";

// Menu for the student area.
const links = [{ to: "/student", label: "โปรเจคของฉัน", end: true }];

export default function StudentLayout() {
  return <AppShell roleLabel="นักศึกษา" links={links} />;
}
