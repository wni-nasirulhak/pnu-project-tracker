import { Navigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext.jsx";

// Guards a route. Optionally restrict to specific roles.
export default function ProtectedRoute({ children, roles }) {
  const { user, loading } = useAuth();

  if (loading) return <div className="center muted">กำลังโหลด...</div>;
  if (!user) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }
  return children;
}
