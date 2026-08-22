import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";
import { useAuth } from "../../context/AuthContext";

function AdminDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [leaves, setLeaves] = useState([]);
  const [burnoutList, setBurnoutList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadAdminData() {
      try {
        setLoading(true);
        const [st, lv, bn] = await Promise.all([
          api.getAdminStats(),
          api.getAdminLeaves(),
          api.getBurnoutDashboard(),
        ]);
        setStats(st);
        setLeaves(lv);
        setBurnoutList(bn);
      } catch (err) {
        console.error("Failed to load admin dashboard data:", err);
      } finally {
        setLoading(false);
      }
    }
    loadAdminData();
  }, []);

  const pendingLeaves = leaves.filter((l) => l.status === "PENDING");
  const highBurnoutEmployees = burnoutList.filter((b) => b.burnoutRiskLevel === "High");

  return (
    <div className="admin-dashboard">
      <div className="page-header">
        <div>
          <p className="page-category">HR Management & AI Command Center</p>
          <h1>Welcome, {user?.firstName || "HR Administrator"}!</h1>
          <span>Organization-wide workforce oversight, AI Leave Triage & Employee Burnout Radar.</span>
        </div>

        <div className="header-actions">
          <Link to="/admin/leave-approvals" className="primary-button">
            ✨ Review AI Leaves ({pendingLeaves.length})
          </Link>
        </div>
      </div>

      <div className="stats-grid">
        <div className="dashboard-card stat-card">
          <div className="stat-icon">👥</div>
          <div>
            <p>Total Staff</p>
            <h3>{stats?.totalEmployees || 3}</h3>
            <span>Active Organization Members</span>
          </div>
        </div>

        <div className="dashboard-card stat-card">
          <div className="stat-icon">✓</div>
          <div>
            <p>Present Today</p>
            <h3>{stats?.presentToday || 2}</h3>
            <span className="success-text">{stats?.attendanceRate || 85}% Attendance</span>
          </div>
        </div>

        <div className="dashboard-card stat-card">
          <div className="stat-icon">□</div>
          <div>
            <p>On Leave</p>
            <h3>{stats?.onLeaveToday || 1}</h3>
            <span>Scheduled Today</span>
          </div>
        </div>

        <div className="dashboard-card stat-card alert-stat-card">
          <div className="stat-icon">🔥</div>
          <div>
            <p>High Burnout Alerts</p>
            <h3 className="error-text">{stats?.highBurnoutCount || highBurnoutEmployees.length || 1}</h3>
            <span>Needs Wellness Review</span>
          </div>
        </div>
      </div>

      {highBurnoutEmployees.length > 0 && (
        <div className="burnout-banner-card">
          <div className="burnout-banner-left">
            <span className="flame-icon">🔥</span>
            <div>
              <h3>Critical AI Burnout Risk Detected ({highBurnoutEmployees.length} Employee)</h3>
              <p>
                <strong>{highBurnoutEmployees[0].user?.profile?.firstName} {highBurnoutEmployees[0].user?.profile?.lastName}</strong> ({highBurnoutEmployees[0].user?.employeeId}) has sustained excessive overtime averaging {highBurnoutEmployees[0].averageDailyHours} hrs/day.
              </p>
            </div>
          </div>
          <Link to="/admin/burnout" className="secondary-button burnout-cta">
            Inspect AI Burnout Radar →
          </Link>
        </div>
      )}

      <div className="dashboard-card">
        <div className="card-header">
          <div>
            <h2>Pending AI Leave Triage Queue</h2>
            <p>Requests automatically triaged by Gemini AI awaiting confirmation</p>
          </div>
          <Link to="/admin/leave-approvals" className="secondary-button">
            View All ({pendingLeaves.length})
          </Link>
        </div>

        {pendingLeaves.length > 0 ? (
          <div className="request-list">
            {pendingLeaves.slice(0, 3).map((leave) => (
              <div key={leave.id} className="request-item">
                <div className="request-item-left">
                  <div className="employee-avatar-circle">
                    {leave.user?.profile?.firstName ? leave.user.profile.firstName[0] : "E"}
                  </div>
                  <div>
                    <strong>{leave.user?.profile?.firstName} {leave.user?.profile?.lastName} ({leave.user?.employeeId})</strong>
                    <span className="sub-text">{leave.type} • {leave.startDate} to {leave.endDate}</span>
                    <p className="reason-snippet">"{leave.reason}"</p>
                  </div>
                </div>

                <div className="request-item-right">
                  {leave.aiRecommendation && (
                    <span className={`ai-pill ${leave.aiRecommendation === "Auto-Approve" ? "ai-auto" : "ai-review"}`}>
                      ✨ {leave.aiRecommendation} ({leave.aiUrgency || 'Med'} Urgency)
                    </span>
                  )}
                  <Link to="/admin/leave-approvals" className="text-button bold">
                    Review Decision →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="empty-state-text">No pending leave requests at this time. All requests are cleared!</p>
        )}
      </div>

      <div className="dashboard-card">
        <div className="card-header">
          <div>
            <h2>Quick Actions & Admin Shortcuts</h2>
            <p>Frequently accessed management modules</p>
          </div>
        </div>

        <div className="quick-actions-grid">
          <Link to="/admin/leave-approvals" className="quick-action-card">
            <span className="action-icon">✨</span>
            <strong>AI Leave Approvals</strong>
            <span>Triage & batch decisions</span>
          </Link>

          <Link to="/admin/burnout" className="quick-action-card">
            <span className="action-icon">🔥</span>
            <strong>Burnout & Wellness Radar</strong>
            <span>Overtime & fatigue diagnostics</span>
          </Link>

          <Link to="/admin/employees" className="quick-action-card">
            <span className="action-icon">👥</span>
            <strong>Employee Directory</strong>
            <span>Manage staff profiles & roles</span>
          </Link>

          <Link to="/admin/attendance" className="quick-action-card">
            <span className="action-icon">🕒</span>
            <strong>Attendance Hub</strong>
            <span>Monitor daily roster & hours</span>
          </Link>

          <Link to="/admin/payroll" className="quick-action-card">
            <span className="action-icon">💳</span>
            <strong>Payroll Management</strong>
            <span>Salary structures & disbursements</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;