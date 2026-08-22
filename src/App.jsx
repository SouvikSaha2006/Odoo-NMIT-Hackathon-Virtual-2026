import AppShell from "./components/layout/AppShell";
import Dashboard from "./pages/employee/Dashboard";
import "./App.css";
function App() {
  return (
    <AppShell>
      <Dashboard />
    </AppShell>
  );
}
export default App;