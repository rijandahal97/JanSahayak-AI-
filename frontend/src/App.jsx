import { Navigate, Route, Routes } from "react-router-dom";
import { useAuth, homePathFor } from "./AuthContext.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import CitizenLayout from "./components/CitizenLayout.jsx";
import SidebarLayout from "./components/SidebarLayout.jsx";
import Login from "./pages/Login.jsx"; import ForgotPassword from "./pages/ForgotPassword.jsx";
import CitizenDashboard from "./pages/CitizenDashboard.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import DepartmentsStaff from "./pages/DepartmentsStaff.jsx";
import StaffHome from "./pages/StaffHome.jsx";
import ComingSoon from "./pages/ComingSoon.jsx";

const ADMIN_MENU = [
  { to: "/admin", label: "Dashboard", icon: "home", end: true },
  { to: "/admin/soon/complaints", label: "Complaints", icon: "list" },
  { to: "/admin/soon/hotspot-map", label: "Hotspot Map", icon: "map" },
  { to: "/admin/departments-staff", label: "Departments and Staff", icon: "users" },
  { to: "/admin/soon/reports", label: "Reports", icon: "chart" },
  { to: "/admin/soon/audit-log", label: "Audit Log", icon: "file" },
];

const STAFF_MENU = [
  { to: "/staff", label: "My Tasks", icon: "list", end: true },
  { to: "/staff/soon/completed", label: "Completed", icon: "check" },
  { to: "/staff/soon/notifications", label: "Notifications", icon: "bell" },
];

export default function App() {
  const { user } = useAuth();

  return (
    <Routes>
      <Route path="/" element={<Navigate to={user ? homePathFor(user.role) : "/login"} replace />} />
      <Route path="/login" element={user ? <Navigate to={homePathFor(user.role)} replace /> : <Login />} />

      <Route path="/app" element={<ProtectedRoute roles={["Citizen"]}><CitizenLayout /></ProtectedRoute>}>
        <Route index element={<CitizenDashboard />} />
        <Route path="soon/:feature" element={<ComingSoon />} />
      </Route>

      <Route path="/admin" element={
        <ProtectedRoute roles={["Admin"]}>
          <SidebarLayout role="Admin" items={ADMIN_MENU} searchHint="Search complaints, IDs, areas..." />
        </ProtectedRoute>}>
        <Route index element={<AdminDashboard />} />
        <Route path="departments-staff" element={<DepartmentsStaff />} />
        <Route path="soon/:feature" element={<ComingSoon />} />
      </Route>

      <Route path="/staff" element={
        <ProtectedRoute roles={["Staff"]}>
          <SidebarLayout role="Staff" items={STAFF_MENU} searchHint="Search my tasks..." />
        </ProtectedRoute>}>
        <Route index element={<StaffHome />} />
        <Route path="soon/:feature" element={<ComingSoon />} />
      </Route>

      <Route path="/forgot-password" element={<ForgotPassword />} /><Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
