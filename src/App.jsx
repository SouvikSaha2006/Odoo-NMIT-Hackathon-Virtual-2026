import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import SignIn from "./pages/Auth/Sign-in";
import SignUp from "./pages/Auth/Sign-up";
import Dashboard from "./pages/employee/dashboard";
import Profile from "./pages/employee/profile";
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