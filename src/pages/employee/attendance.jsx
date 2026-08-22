import { useState, useEffect } from "react";
import api from "../../services/api";
import { useAuth } from "../../context/AuthContext";

function Attendance() {
  const { user } = useAuth();
  const [todayRecord, setTodayRecord] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [message, setMessage] = useState("");

  const loadAttendance = async () => {
    try {
      setLoading(true);
      const [today, hist] = await Promise.all([
        api.getTodayAttendance(),
        api.getMyAttendanceHistory()
      ]);
      setTodayRecord(today);
      setHistory(hist);
    } catch (err) {
      console.error("Failed to load attendance:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAttendance();
  }, [user]);

  const handleCheckIn = async () => {
    setActionLoading(true);
    setMessage("");
    try {
      await api.checkIn();
      setMessage("✅ Checked in successfully for today!");
      await loadAttendance();
    } catch (err) {
      setMessage(`❌ ${err.message || "Failed to check in"}`);
    } finally {
      setActionLoading(false);
    }
  };

  const handleCheckOut = async () => {
    setActionLoading(true);
    setMessage("");
    try {
      await api.checkOut();
      setMessage("✅ Checked out successfully! Work hours updated.");
      await loadAttendance();
    } catch (err) {
      setMessage(`❌ ${err.message || "Failed to check out"}`);
    } finally {
      setActionLoading(false);
    }
  };

  const isCheckedIn = todayRecord && todayRecord.checkIn && !todayRecord.checkOut;
  const isCheckedOut = todayRecord && todayRecord.checkOut;

  const todayStr = new Date().toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric"
  });

  const totalWeeklyHours = history.slice(0, 5).reduce((sum, h) => sum + (h.totalHours || 0), 0);

  return (
    <div className="attendance-page">
      <div className="page-header">
        <div>
          <p className="page-category">Employee Workspace / Attendance Tracking</p>
          <h1>My Attendance</h1>
          <span>Record daily working shifts and monitor weekly hours accumulation.</span>
        </div>

        <div className="header-actions">
          {!isCheckedIn && !isCheckedOut && (
            <button className="primary-button" onClick={handleCheckIn} disabled={actionLoading}>
              {actionLoading ? "Clocking In..." : "Clock In Now"}
            </button>
          )}
          {isCheckedIn && (
            <button className="secondary-button" onClick={handleCheckOut} disabled={actionLoading}>
              {actionLoading ? "Clocking Out..." : "Clock Out"}
            </button>
          )}
        </div>
      </div>

      {message && <div className="alert-banner">{message}</div>}

      <div className="stats-grid">
        <div className="dashboard-card stat-card">
          <div className="stat-icon">✓</div>
          <div>
            <p>Today's Status</p>
            <h3>{isCheckedIn ? "Present (Active)" : isCheckedOut ? "Completed" : "Not Clocked In"}</h3>
            <span>{todayStr}</span>
          </div>
        </div>

        <div className="dashboard-card stat-card">
          <div className="stat-icon">◷</div>
          <div>
            <p>Check-In</p>
            <h3>
              {todayRecord?.checkIn
                ? new Date(todayRecord.checkIn).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
                : "--:--"}
            </h3>
            <span>Today's Start Time</span>
          </div>
        </div>

        <div className="dashboard-card stat-card">
          <div className="stat-icon">◷</div>
          <div>
            <p>Today's Hours</p>
            <h3>{todayRecord?.totalHours ? `${todayRecord.totalHours} hrs` : isCheckedIn ? "Active..." : "0 hrs"}</h3>
            <span>Working Shift</span>
          </div>
        </div>

        <div className="dashboard-card stat-card">
          <div className="stat-icon">◷</div>
          <div>
            <p>Logged Hours</p>
            <h3>{totalWeeklyHours.toFixed(1)} hrs</h3>
            <span>Recent 5 shifts</span>
          </div>
        </div>
      </div>

      <div className="dashboard-card attendance-detail">
        <div className="card-header">
          <div>
            <h2>Today's Live Shift</h2>
            <p>{todayStr}</p>
          </div>
          <span className={`status-badge ${isCheckedIn ? "present" : isCheckedOut ? "approved" : "rejected"}`}>
            {isCheckedIn ? "Shift in Progress" : isCheckedOut ? "Shift Completed" : "Not Started"}
          </span>
        </div>

        <div className="attendance-times">
          <div>
            <span>Check-in</span>
            <strong>
              {todayRecord?.checkIn
                ? new Date(todayRecord.checkIn).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
                : "--:--"}
            </strong>
          </div>

          <div>
            <span>Check-out</span>
            <strong>
              {todayRecord?.checkOut
                ? new Date(todayRecord.checkOut).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
                : "--:--"}
            </strong>
          </div>

          <div>
            <span>Total Hours</span>
            <strong>{todayRecord?.totalHours ? `${todayRecord.totalHours} hrs` : "--"}</strong>
          </div>
        </div>

        <div className="clock-actions">
          {!isCheckedIn && !isCheckedOut && (
            <button className="primary-button" onClick={handleCheckIn} disabled={actionLoading}>
              Clock In Now
            </button>
          )}
          {isCheckedIn && (
            <button className="secondary-button" onClick={handleCheckOut} disabled={actionLoading}>
              Clock Out & Save Shift
            </button>
          )}
          {isCheckedOut && (
            <span className="success-text bold">✓ Shift recorded successfully for today.</span>
          )}
        </div>
      </div>

      <div className="dashboard-card">
        <div className="card-header">
          <div>
            <h2>Attendance History Log</h2>
            <p>Complete historical attendance records</p>
          </div>
        </div>

        {loading ? (
          <p className="loading-text">Loading attendance records...</p>
        ) : history.length > 0 ? (
          <div className="attendance-table">
            <div className="attendance-table-header">
              <span>Date</span>
              <span>Check-in</span>
              <span>Check-out</span>
              <span>Hours</span>
              <span>Status</span>
            </div>

            {history.map((record) => (
              <div key={record.id} className="attendance-table-row">
                <span className="bold-cell">{record.date}</span>
                <span>
                  {record.checkIn
                    ? new Date(record.checkIn).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
                    : "--:--"}
                </span>
                <span>
                  {record.checkOut
                    ? new Date(record.checkOut).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
                    : "--:--"}
                </span>
                <span>{record.totalHours} hrs</span>
                <span className={`status-badge ${record.status?.toLowerCase()}`}>
                  {record.status}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="empty-state-text">No attendance history found.</p>
        )}
      </div>
    </div>
  );
}

export default Attendance;