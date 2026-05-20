import { Routes, Route, Navigate } from "react-router-dom";
import AdminLayout from "./layouts/AdminLayout.jsx";
import EmployeeLayout from "./layouts/EmployeeLayout.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import POS from "./pages/POS.jsx";
import Inventory from "./pages/Inventory.jsx";
import Users from "./pages/Users.jsx";
import Reports from "./pages/Reports.jsx";
import Access from "./pages/Access.jsx";
import Login from "./pages/Login.jsx";
import { getAuth, isAdmin, isEmployee } from "./auth/auth.js";

const roleDefaultPath = (roles) => {
  if (isAdmin(roles)) {
    return "/dashboard";
  }

  if (isEmployee(roles)) {
    return "/pos";
  }

  return "/login";
};

function RoleRedirect() {
  const auth = getAuth();
  if (!auth.token) {
    return <Navigate to="/login" replace />;
  }

  return <Navigate to={roleDefaultPath(auth.roles)} replace />;
}

function RequireAdmin({ children }) {
  const auth = getAuth();
  if (!auth.token) {
    return <Navigate to="/login" replace />;
  }

  if (!isAdmin(auth.roles)) {
    return <Navigate to="/pos" replace />;
  }

  return children;
}

function RequirePosAccess({ children }) {
  const auth = getAuth();
  if (!auth.token) {
    return <Navigate to="/login" replace />;
  }

  if (!isAdmin(auth.roles) && !isEmployee(auth.roles)) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

function PosPage() {
  const auth = getAuth();
  if (isAdmin(auth.roles)) {
    return (
      <AdminLayout>
        <POS />
      </AdminLayout>
    );
  }

  return (
    <EmployeeLayout>
      <POS />
    </EmployeeLayout>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<RoleRedirect />} />
      <Route
        element={
          <RequireAdmin>
            <AdminLayout />
          </RequireAdmin>
        }
      >
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/inventory" element={<Inventory />} />
        <Route path="/users" element={<Users />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/access" element={<Access />} />
      </Route>
      <Route
        path="/pos"
        element={
          <RequirePosAccess>
            <PosPage />
          </RequirePosAccess>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
