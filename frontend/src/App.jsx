import { Routes, Route, Navigate } from "react-router-dom";

import { useAuth } from "./context/AuthContext.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import AdvisorLayout from "./pages/advisor/AdvisorLayout.jsx";
import AdvisorDashboard from "./pages/advisor/AdvisorDashboard.jsx";
import ReportsPage from "./pages/advisor/ReportsPage.jsx";
import StageReview from "./pages/advisor/StageReview.jsx";
import BriefPage from "./pages/advisor/BriefPage.jsx";
import StudentLayout from "./pages/student/StudentLayout.jsx";
import StudentHome from "./pages/student/StudentHome.jsx";
import StageDetail from "./pages/student/StageDetail.jsx";
import AdminUsers from "./pages/admin/AdminUsers.jsx";
import AdminTerms from "./pages/admin/AdminTerms.jsx";
import AdminStages from "./pages/admin/AdminStages.jsx";

// Sends the logged-in user to the right home based on role.
function RoleHome() {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (user.role === "student") return <Navigate to="/student" replace />;
  return <Navigate to="/advisor" replace />; // advisor + admin
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />

      <Route path="/" element={<RoleHome />} />

      {/* Advisor / admin area */}
      <Route
        path="/advisor"
        element={
          <ProtectedRoute roles={["advisor", "admin"]}>
            <AdvisorLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<AdvisorDashboard />} />
        <Route path="brief" element={<BriefPage />} />
        <Route path="reports" element={<ReportsPage />} />
        <Route path="stages/:id" element={<StageReview />} />
        {/* Admin-only management (nested under the advisor area) */}
        <Route
          path="admin/users"
          element={
            <ProtectedRoute roles={["admin"]}>
              <AdminUsers />
            </ProtectedRoute>
          }
        />
        <Route
          path="admin/terms"
          element={
            <ProtectedRoute roles={["admin"]}>
              <AdminTerms />
            </ProtectedRoute>
          }
        />
        <Route
          path="admin/stages"
          element={
            <ProtectedRoute roles={["admin"]}>
              <AdminStages />
            </ProtectedRoute>
          }
        />
      </Route>

      {/* Student area */}
      <Route
        path="/student"
        element={
          <ProtectedRoute roles={["student"]}>
            <StudentLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<StudentHome />} />
        <Route path="stages/:id" element={<StageDetail />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
