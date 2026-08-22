import { useState } from "react";
import { useAuth, DEMO_PROFILES } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

function Topbar() {
  const { user, demoLogin, logout } = useAuth();
  const navigate = useNavigate();
  const [showSwitcher, setShowSwitcher] = useState(false);

  const handleSwitch = async (email, role) => {
    setShowSwitcher(false);
    await demoLogin(email);
    if (role === 'HR_ADMIN') {
      navigate('/admin/dashboard');
    } else {
      navigate('/dashboard');
    }
  };

  const todayFormatted = new Date().toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <header className="topbar">
      <div className="topbar-left">
        <div className="system-pill">
          <span className="live-dot"></span>
          <span>Dayflow AI Microservice: <strong>Online</strong></span>
        </div>
        <span className="topbar-date">{todayFormatted}</span>
      </div>

      <div className="topbar-right">
        <div className="demo-switcher-wrapper">
          <button 
            className="demo-switch-button"
            onClick={() => setShowSwitcher(!showSwitcher)}
            title="Switch Demo Persona"
          >
            <span>⇄ Switch Demo User</span>
          </button>

          {showSwitcher && (
            <div className="demo-dropdown">
              <div className="demo-dropdown-header">Switch Demo Profile</div>
              {DEMO_PROFILES.map((p) => (
                <div 
                  key={p.id} 
                  className={`demo-dropdown-item ${user?.email === p.email ? 'active' : ''}`}
                  onClick={() => handleSwitch(p.email, p.role)}
                >
                  <div className="demo-avatar" style={{ background: p.color }}>{p.avatar}</div>
                  <div className="demo-info">
                    <strong>{p.name} ({p.id})</strong>
                    <span className="demo-role-text">{p.roleLabel} • {p.badge}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="user-menu" onClick={() => setShowSwitcher(!showSwitcher)}>
          <div className="avatar">
            {user?.firstName ? user.firstName[0] : (user?.employeeId ? user.employeeId[0] : 'D')}
          </div>
          <div className="user-info">
            <strong>{user?.firstName || 'User'} {user?.lastName || ''}</strong>
            <span className="badge-role">{user?.role === 'HR_ADMIN' ? 'HR Admin' : 'Employee'}</span>
          </div>
          <span className="chevron">▾</span>
        </div>
      </div>
    </header>
  );
}

export default Topbar;