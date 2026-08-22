import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";
import { useAuth } from "../../context/AuthContext";

function Dashboard() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [clockLoading, setClockLoading] = useState(false);
  const [message, setMessage] = useState("");

  const loadDashboard = async () => {
    try {
      setLoading(true);
      const res = await api.getDashboard();
      setData(res);
    } catch (err) {
      console.error("Failed to load dashboard:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, [user]);

  const handleCheckIn = async () => {
    setClockLoading(true);
    setMessage("");
    try {
      await api.checkIn();
      setMessage("✅ Successfully checked in for today!");
      await loadDashboard();
    } catch (err) {
      setMessage(`❌ ${err.message || "Failed to check in"}`);
    } finally {
      setClockLoading(false);
    }
  };

  const handleCheckOut = async () => {
    setClockLoading(true);
    setMessage("");
    try {
      await api.checkOut();
      setMessage("✅ Successfully checked out!");
      await loadDashboard();
    } catch (err) {
      setMessage(`❌ ${err.message || "Failed to check out"}`);
    } finally {
      setClockLoading(false);
    }
  };

  const todayAttendance = data?.todayAttendance;
  const isCheckedIn = todayAttendance && todayAttendance.checkIn && !todayAttendance.checkOut;
  const isCheckedOut = todayAttendance && todayAttendance.checkOut;

  const todayStr = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric"
  });

  return (
    <div className="dashboard">
      <div className="page-header">
        <div className="page-header-text">
          <p className="page-category">{todayStr}</p>
          <h1>Good day, {user?.firstName || data?.name || "Employee"}!</h1>
          <span className="page-subtitle">
            {user?.jobTitle || data?.jobTitle || "Staff"} • {user?.department || data?.department || "General"} Department
          </span>
        </div>

        <div className="header-actions">
          <Link to="/leave" className="primary-button">
            + Apply for Leave
          </Link>
        </div>
      </div>

      {message && <div className="alert-banner">{message}</div>}

      {/* Burnout Wellness Alert for High Risk profiles (like Rohit Roy) */}
      {data?.burnoutAnalysis && data.burnoutAnalysis.burnoutRiskLevel === 'High' && (
        <div className="burnout-alert-card">
          <div className="burnout-alert-icon">⚠️</div>
          <div className="burnout-alert-content">
            <h3>AI Wellness Alert: High Workload Detected (Risk Score: {data.burnoutAnalysis.burnoutScore})</h3>
            <p><strong>Avg Daily Hours: {data.burnoutAnalysis.averageDailyHours}h</strong> • Total Overtime: {data.burnoutAnalysis.totalOvertimeHours}h</p>
            <p className="burnout-rec">💡 <em>{data.burnoutAnalysis.hrRecommendation}</em></p>
          </div>
        </div>
      )}

      <div className="stats-grid">
        <div className="dashboard-card stat-card">
          <div className="stat-icon">✓</div>
          <div>
            <p>Today's Attendance</p>
            <h3>{isCheckedIn ? "Present (Active)" : isCheckedOut ? "Completed" : "Not Clocked In"}</h3>
            <span className={isCheckedIn ? "success-text" : "muted-text"}>
              {isCheckedIn ? "Currently on shift" : isCheckedOut ? "Checked out" : "Pending check-in"}
            </span>
          </div>
        </div>

        <div className="dashboard-card stat-card">
          <div className="stat-icon">◷</div>
          <div>
            <p>Work Hours</p>
            <h3>{todayAttendance?.totalHours ? `${todayAttendance.totalHours} hrs` : isCheckedIn ? "Active..." : "0 hrs"}</h3>
            <span>Today's Total</span>
          </div>
        </div>

        <div className="dashboard-card stat-card">
          <div className="stat-icon">□</div>
          <div>
            <p>Available Leave</p>
            <h3>12 Days</h3>
            <span>Casual: 6 • Sick: 4 • Paid: 2</span>
          </div>
        </div>

        <div className="dashboard-card stat-card">
          <div className="stat-icon">₹</div>
          <div>
            <p>Pending Leaves</p>
            <h3>{data?.pendingLeavesCount || 0} Requests</h3>
            <span>Under AI / HR Review</span>
          </div>
        </div>
      </div>

      <div className="dashboard-main-grid">
        <div className="dashboard-card attendance-card">
          <div className="card-header">
            <div>
              <h2>Live Clock-In / Out</h2>
              <p>Record your working shifts in real-time</p>
            </div>
            <span className={`status-badge ${isCheckedIn ? "present" : isCheckedOut ? "approved" : "rejected"}`}>
              {isCheckedIn ? "Clocked In" : isCheckedOut ? "Checked Out" : "Not In"}
            </span>
          </div>

          <div className="attendance-times">
            <div>
              <span>Check-in Time</span>
              <strong>{todayAttendance?.checkIn ? new Date(todayAttendance.checkIn).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : "--:--"}</strong>
            </div>

            <div>
              <span>Check-out Time</span>
              <strong>{todayAttendance?.checkOut ? new Date(todayAttendance.checkOut).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : "--:--"}</strong>
            </div>

            <div>
              <span>Recorded Hours</span>
              <strong>{todayAttendance?.totalHours ? `${todayAttendance.totalHours} hrs` : "--"}</strong>
            </div>
          </div>

          <div className="clock-actions">
            {!isCheckedIn && !isCheckedOut && (
              <button className="primary-button" onClick={handleCheckIn} disabled={clockLoading}>
                {clockLoading ? "Clocking In..." : "Clock In Now"}
              </button>
            )}
            {isCheckedIn && (
              <button className="secondary-button check-out-btn" onClick={handleCheckOut} disabled={clockLoading}>
                {clockLoading ? "Clocking Out..." : "Clock Out"}
              </button>
            )}
            {isCheckedOut && (
              <button className="secondary-button" disabled>
                Shift Completed Today
              </button>
            )}
          </div>
        </div>

        <div className="dashboard-card">
          <div className="card-header">
            <div>
              <h2>Leave Balance</h2>
              <p>Your annual leave allocation</p>
            </div>
          </div>

          <div className="leave-list">
            <div className="leave-row">
              <span>Casual Leave (Personal / Urgent)</span>
              <strong>6 days available</strong>
            </div>

            <div className="leave-row">
              <span>Sick / Medical Leave (AI Auto-Triage)</span>
              <strong>4 days available</strong>
            </div>

            <div className="leave-row">
              <span>Paid Vacation Leave</span>
              <strong>2 days available</strong>
            </div>
          </div>

          <Link to="/leave" className="secondary-button full-width text-center">
            View All Leaves & Apply
          </Link>
        </div>
      </div>

      <div className="dashboard-card recent-leaves">
        <div className="card-header">
          <div>
            <h2>My Recent Leave Requests</h2>
            <p>Tracking AI Triage decisions & HR approval status</p>
          </div>

          <Link to="/leave" className="text-button">
            View all
          </Link>
        </div>

        {data?.recentLeaves && data.recentLeaves.length > 0 ? (
          <div className="leave-table">
            <div className="leave-table-header">
              <span>Type</span>
              <span>Dates</span>
              <span>Reason</span>
              <span>AI Triage</span>
              <span>Status</span>
            </div>

            {data.recentLeaves.map((leave) => (
              <div key={leave.id} className="leave-table-row">
                <span className="bold-cell">{leave.type}</span>
                <span>{leave.startDate} to {leave.endDate}</span>
                <span className="reason-cell">{leave.reason}</span>
                <span>
                  {leave.aiRecommendation ? (
                    <span className={`ai-pill ${leave.aiRecommendation === 'Auto-Approve' ? 'ai-auto' : 'ai-review'}`}>
                      ✨ {leave.aiRecommendation} ({Math.round((leave.aiConfidenceScore || 0.9) * 100)}%)
                    </span>
                  ) : (
                    <span className="muted-text">Pending AI</span>
                  )}
                </span>
                <span className={`status-badge ${leave.status.toLowerCase()}`}>
                  {leave.status}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="empty-state-text">No recent leave requests found. Click "Apply for Leave" above to submit one.</p>
        )}
      </div>
    </div>
  );
}

export default Dashboard;