import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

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
import AdminPayroll from "./pages/Admin/payroll";

import AppShell from "./components/layout/AppShell";
import "./App.css";

function ProtectedRoute({ children, admin = false }) {
  const token = localStorage.getItem("dayflow_token");
  const user = JSON.parse(localStorage.getItem("dayflow_user") || "null");

  if (!token) {
    return <Navigate to="/signin" replace />;
  }

  if (admin && user?.role !== "HR_ADMIN") {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />

        {/* EMPLOYEE */}

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <AppShell>
                <Dashboard />
              </AppShell>
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <AppShell>
                <Profile />
              </AppShell>
            </ProtectedRoute>
          }
        />

        <Route
          path="/attendance"
          element={
            <ProtectedRoute>
              <AppShell>
                <Attendance />
              </AppShell>
            </ProtectedRoute>
          }
        />

        <Route
          path="/leave"
          element={
            <ProtectedRoute>
              <AppShell>
                <Leave />
              </AppShell>
            </ProtectedRoute>
          }
        />

        <Route
          path="/payroll"
          element={
            <ProtectedRoute>
              <AppShell>
                <Payroll />
              </AppShell>
            </ProtectedRoute>
          }
        />

        {/* ADMIN */}

        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute admin>
              <AppShell>
                <AdminDashboard />
              </AppShell>
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/employees"
          element={
            <ProtectedRoute admin>
              <AppShell>
                <Employees />
              </AppShell>
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/employees/:id"
          element={
            <ProtectedRoute admin>
              <AppShell>
                <EmployeeDetail />
              </AppShell>
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/attendance"
          element={
            <ProtectedRoute admin>
              <AppShell>
                <AdminAttendance />
              </AppShell>
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/leave-approvals"
          element={
            <ProtectedRoute admin>
              <AppShell>
                <LeaveApprovals />
              </AppShell>
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/payroll"
          element={
            <ProtectedRoute admin>
              <AppShell>
                <AdminPayroll />
              </AppShell>
            </ProtectedRoute>
          }
        />

        <Route
          path="/"
          element={<Navigate to="/signin" replace />}
        />

        <Route
          path="*"
          element={<Navigate to="/signin" replace />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
