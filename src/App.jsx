import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import SignIn from "./pages/Auth/Sign-in";
import SignUp from "./pages/Auth/Sign-up";
import Dashboard from "./pages/employee/dashboard";
import Profile from "./pages/employee/profile";
import Attendance from "./pages/employee/attendance";
import Leave from "./pages/employee/leave";
import Payroll from "./pages/employee/payroll";
import AdminDashboard from "./pages/Admin/dashboard";
import Employees from "./pages/Admin/employees";
import EmployeeDetail from "./pages/Admin/employee-details";
import AdminAttendance from "./pages/Admin/attendance";
import LeaveApprovals from "./pages/Admin/leave-approvals";
import BurnoutRadar from "./pages/Admin/burnout-radar";
import AdminPayroll from "./pages/Admin/payroll";
import AppShell from "./components/layout/AppShell";
import "./App.css";

function ProtectedRoute({ children, adminOnly = false }) {
  const { user, token, loading } = useAuth();

  if (loading && !token) {
    return <div className="loading-screen">Loading Dayflow HRMS...</div>;
  }

  if (!token && !user) {
    return <Navigate to="/signin" replace />;
  }

  if (adminOnly && user?.role !== 'HR_ADMIN') {
    return <Navigate to="/dashboard" replace />;
  }

  return <AppShell>{children}</AppShell>;
}

function AppRoutes() {
  const { user } = useAuth();

  return (
    <Routes>
      <Route path="/signin" element={<SignIn />} />
      <Route path="/signup" element={<SignUp />} />

      {/* Employee Routes */}
      <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
      <Route path="/attendance" element={<ProtectedRoute><Attendance /></ProtectedRoute>} />
      <Route path="/leave" element={<ProtectedRoute><Leave /></ProtectedRoute>} />
      <Route path="/payroll" element={<ProtectedRoute><Payroll /></ProtectedRoute>} />

      {/* Admin / HR Routes */}
      <Route path="/admin/dashboard" element={<ProtectedRoute adminOnly><AdminDashboard /></ProtectedRoute>} />
      <Route path="/admin/employees" element={<ProtectedRoute adminOnly><Employees /></ProtectedRoute>} />
      <Route path="/admin/employees/:id" element={<ProtectedRoute adminOnly><EmployeeDetail /></ProtectedRoute>} />
      <Route path="/admin/attendance" element={<ProtectedRoute adminOnly><AdminAttendance /></ProtectedRoute>} />
      <Route path="/admin/leave-approvals" element={<ProtectedRoute adminOnly><LeaveApprovals /></ProtectedRoute>} />
      <Route path="/admin/burnout" element={<ProtectedRoute adminOnly><BurnoutRadar /></ProtectedRoute>} />
      <Route path="/admin/payroll" element={<ProtectedRoute adminOnly><AdminPayroll /></ProtectedRoute>} />

      {/* Default fallback */}
      <Route
        path="*"
        element={
          <Navigate
            to={user ? (user.role === 'HR_ADMIN' ? "/admin/dashboard" : "/dashboard") : "/signin"}
            replace
          />
        }
      />
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;