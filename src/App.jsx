import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import SignIn from "./pages/Auth/Sign-in";
import SignUp from "./pages/Auth/Sign-up";
import Dashboard from "./pages/employee/dashboard";
import Profile from "./pages/employee/profile";
import Attendance from "./pages/employee/attendance";
import Leave from "./pages/employee/leave";
import Payroll from "./pages/employee/payroll";
import AdminDashboard from "./pages/admin/dashboard";
import Employees from "./pages/admin/employees";
import EmployeeDetail from "./pages/admin/employee-details";
import AdminAttendance from "./pages/admin/attendance";
import LeaveApprovals from "./pages/admin/leave-approvals";
import AdminPayroll from "./pages/admin/payroll";
import AppShell from "./components/layout/AppShell";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/signin"
          element={<SignIn/>}/>

        <Route
          path="/signup"
          element={<SignUp />}/>

        <Route
          path="/dashboard"
          element={
            <AppShell>
            <Dashboard/>
            </AppShell>}/>

        <Route
          path="/profile"
          element={
            <AppShell>
              <Profile/>
            </AppShell>}/>

        <Route
          path="/attendance"
          element={
         <AppShell>
          <Attendance/>
        </AppShell>}/>

        <Route
          path="/leave"
          element={
        <AppShell>
            <Leave />
        </AppShell>}/>

        <Route
          path="/payroll"
          element={
        <AppShell>
          <Payroll/>
        </AppShell>}/>

        <Route
  path="/admin/dashboard"
  element={
    <AppShell>
      <AdminDashboard />
    </AppShell>
  }
/>

<Route
  path="/admin/employees"
  element={
    <AppShell>
      <Employees />
    </AppShell>
  }
/>

<Route
  path="/admin/employees/:id"
  element={
    <AppShell>
      <EmployeeDetail />
    </AppShell>
  }
/>

<Route
  path="/admin/attendance"
  element={
    <AppShell>
      <AdminAttendance />
    </AppShell>
  }
/>

<Route
  path="/admin/leave-approvals"
  element={
    <AppShell>
      <LeaveApprovals />
    </AppShell>
  }
/>

<Route
  path="/admin/payroll"
  element={
    <AppShell>
      <AdminPayroll />
    </AppShell>
  }
/>

        <Route
          path="*"
          element={
            <Navigate
              to="/signin"
              replace/>}/>
      </Routes>
    </BrowserRouter>
  );
}
export default App;