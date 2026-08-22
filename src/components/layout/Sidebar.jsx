function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-mark">D</div>

        <div>
          <h2>Dayflow</h2>
          <span>HR Management</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        <button className="nav-item active">
          <span className="nav-icon">⌂</span>
          <span>Dashboard</span>
        </button>

        <button className="nav-item">
          <span className="nav-icon">◯</span>
          <span>Profile</span>
        </button>

        <button className="nav-item">
          <span className="nav-icon">◷</span>
          <span>Attendance</span>
        </button>

        <button className="nav-item">
          <span className="nav-icon">□</span>
          <span>Leave</span>
        </button>

        <button className="nav-item">
          <span className="nav-icon">₹</span>
          <span>Payroll</span>
        </button>
      </nav>

      <div className="sidebar-bottom">
        <button className="nav-item">
          <span className="nav-icon">⚙</span>
          <span>Settings</span>
        </button>

        <button className="nav-item logout">
          <span className="nav-icon">↪</span>
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}
export default Sidebar;