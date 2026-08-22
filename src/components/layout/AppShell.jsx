import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

function AppShell({ children }) {
  return (
    <div className="app-shell">
      <Sidebar />
      <main className="main-content">
        <Topbar />
        <div className="page-content">{children}</div>
      </main>
    </div>
  );
}

export default AppShell;