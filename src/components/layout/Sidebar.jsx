import { NavLink, useNavigate } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();

  return (
    <aside className="sidebar">

      {/* Logo */}

      <div className="sidebar-logo">
        <div className="logo-mark">D</div>

        <div>
          <h2>Dayflow</h2>
          <span>HR Management</span>
        </div>
      </div>


      {/* Employee Navigation */}

      <nav className="sidebar-nav">

        <p className="nav-section-title">
          Employee
        </p>

        <NavLink
          to="/dashboard"
          className="nav-item"
        >
          <span className="nav-icon">⌂</span>
          <span>Dashboard</span>
        </NavLink>


        <NavLink
          to="/profile"
          className="nav-item"
        >
          <span className="nav-icon">◯</span>
          <span>Profile</span>
        </NavLink>


        <NavLink
          to="/attendance"
          className="nav-item"
        >
          <span className="nav-icon">◷</span>
          <span>Attendance</span>
        </NavLink>


        <NavLink
          to="/leave"
          className="nav-item"
        >
          <span className="nav-icon">□</span>
          <span>Leave</span>
        </NavLink>


        <NavLink
          to="/payroll"
          className="nav-item"
        >
          <span className="nav-icon">₹</span>
          <span>Payroll</span>
        </NavLink>


        {/* Admin Navigation */}

        <p className="nav-section-title">
          Admin / HR
        </p>


        <NavLink
          to="/admin/dashboard"
          className="nav-item"
        >
          <span className="nav-icon">⌂</span>
          <span>HR Dashboard</span>
        </NavLink>


        <NavLink
          to="/admin/employees"
          className="nav-item"
        >
          <span className="nav-icon">👥</span>
          <span>Employees</span>
        </NavLink>


        <NavLink
          to="/admin/attendance"
          className="nav-item"
        >
          <span className="nav-icon">◷</span>
          <span>Attendance</span>
        </NavLink>


        <NavLink
          to="/admin/leave-approvals"
          className="nav-item"
        >
          <span className="nav-icon">✓</span>
          <span>Leave Approvals</span>
        </NavLink>


        <NavLink
          to="/admin/payroll"
          className="nav-item"
        >
          <span className="nav-icon">₹</span>
          <span>Payroll</span>
        </NavLink>

      </nav>


      {/* Bottom */}

      <div className="sidebar-bottom">

        <button
          className="nav-item"
          onClick={() => navigate("/settings")}
        >
          <span className="nav-icon">⚙</span>
          <span>Settings</span>
        </button>


        <button
          className="nav-item logout"
          onClick={() => navigate("/signin")}
        >
          <span className="nav-icon">↪</span>
          <span>Logout</span>
        </button>

      </div>

    </aside>
  );
}

export default Sidebar;