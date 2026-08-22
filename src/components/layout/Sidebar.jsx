import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function Sidebar() {
  const navigate = useNavigate();
  const { user, logout, isAdmin } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/signin");
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-mark">D</div>
        <div>
          <h2>Dayflow</h2>
          <span className="logo-badge">HRMS + AI Engine</span>
        </div>
      </div>

      {user && (
        <div className="sidebar-user-pill">
          <div className="user-avatar-sm">
            {user.firstName ? user.firstName[0] : (user.employeeId ? user.employeeId[0] : 'U')}
          </div>
          <div className="user-pill-info">
            <strong>{user.firstName} {user.lastName || ''}</strong>
            <span className="user-pill-role">{user.role === 'HR_ADMIN' ? 'HR Administrator' : (user.jobTitle || 'Employee')}</span>
          </div>
        </div>
      )}

      <nav className="sidebar-nav">
        <p className="nav-section-title">Employee Workspace</p>

        <NavLink to="/dashboard" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <span className="nav-icon">⌂</span>
          <span>Dashboard</span>
        </NavLink>

        <NavLink to="/attendance" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <span className="nav-icon">◷</span>
          <span>Attendance</span>
        </NavLink>

        <NavLink to="/leave" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <span className="nav-icon">□</span>
          <span>Leave & AI Triage</span>
        </NavLink>

        <NavLink to="/payroll" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <span className="nav-icon">₹</span>
          <span>My Payroll</span>
        </NavLink>

        <NavLink to="/profile" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
          <span className="nav-icon">◯</span>
          <span>Profile</span>
        </NavLink>

        {isAdmin && (
          <>
            <p className="nav-section-title admin-title">HR Admin & AI Command</p>

            <NavLink to="/admin/dashboard" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              <span className="nav-icon">📊</span>
              <span>HR Overview</span>
            </NavLink>

            <NavLink to="/admin/employees" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              <span className="nav-icon">👥</span>
              <span>Employees</span>
            </NavLink>

            <NavLink to="/admin/attendance" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              <span className="nav-icon">🕒</span>
              <span>Attendance Hub</span>
            </NavLink>

            <NavLink to="/admin/leave-approvals" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              <span className="nav-icon">✨</span>
              <span>AI Leave Approvals</span>
            </NavLink>

            <NavLink to="/admin/burnout" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              <span className="nav-icon">🔥</span>
              <span>AI Burnout Radar</span>
            </NavLink>

            <NavLink to="/admin/payroll" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              <span className="nav-icon">💳</span>
              <span>Payroll Management</span>
            </NavLink>
          </>
        )}
      </nav>

      <div className="sidebar-bottom">
        <button className="nav-item logout" onClick={handleLogout}>
          <span className="nav-icon">↪</span>
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;