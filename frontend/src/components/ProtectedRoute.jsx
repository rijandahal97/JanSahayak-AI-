import { Navigate } from "react-router-dom";
import { useAuth, homePathFor } from "../AuthContext.jsx";

// Only lets in users who are logged in and have one of the allowed roles
export default function ProtectedRoute({ roles, children }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(user.role)) return <Navigate to={homePathFor(user.role)} replace />;
  return children;
}
