import { useState, useEffect } from "react";
import api from "../../services/api";

function AdminAttendance() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState("2026-08-22");
  const [deptFilter, setDeptFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [search, setSearch] = useState("");

  const loadAttendance = async (date) => {
    try {
      setLoading(true);
      const data = await api.getAdminAttendance(date);
      setRecords(data);
    } catch (err) {
      console.error("Failed to load admin attendance:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAttendance(selectedDate);
  }, [selectedDate]);

  const filteredRecords = records.filter((r) => {
    if (deptFilter !== "all" && r.user?.profile?.department !== deptFilter) return false;
    if (statusFilter !== "all" && r.status?.toLowerCase() !== statusFilter.toLowerCase()) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      const name = `${r.user?.profile?.firstName || ""} ${r.user?.profile?.lastName || ""}`.toLowerCase();
      const empId = (r.user?.employeeId || "").toLowerCase();
      if (!name.includes(q) && !empId.includes(q)) return false;
    }
    return true;
  });

  const presentCount = records.filter((r) => r.status === "PRESENT" || r.status === "HALF_DAY").length;
  const overtimeCount = records.filter((r) => r.totalHours >= 10.0).length;

  return (
    <div className="admin-attendance-page">
      <div className="page-header">
        <div>
          <p className="page-category">HR Management / Organization Attendance</p>
          <h1>Attendance Management Hub</h1>
          <span>Monitor organization-wide shifts, daily presence, and overtime accumulation.</span>
        </div>

        <button className="secondary-button" onClick={() => loadAttendance(selectedDate)}>
          ↻ Refresh Roster
        </button>
      </div>

      <div className="stats-grid">
        <div className="dashboard-card stat-card">
          <div className="stat-icon">👥</div>
          <div>
            <p>Roster on {selectedDate}</p>
            <h3>{records.length} Staff</h3>
            <span>Attendance Logged</span>
          </div>
        </div>

        <div className="dashboard-card stat-card">
          <div className="stat-icon">✓</div>
          <div>
            <p>Present / On-Shift</p>
            <h3>{presentCount}</h3>
            <span className="success-text">Active Attendance</span>
          </div>
        </div>

        <div className="dashboard-card stat-card">
          <div className="stat-icon">🔥</div>
          <div>
            <p>Overtime Shifts (&gt;10h)</p>
            <h3 className={overtimeCount > 0 ? "error-text" : ""}>{overtimeCount}</h3>
            <span>Long Shifts</span>
          </div>
        </div>

        <div className="dashboard-card stat-card">
          <div className="stat-icon">🕒</div>
          <div>
            <p>Selected Date</p>
            <h3>{selectedDate}</h3>
            <span>Filter Active</span>
          </div>
        </div>
      </div>

      <div className="dashboard-card">
        <div className="card-header">
          <div>
            <h2>Daily Attendance Roster</h2>
            <p>Select a date to filter attendance records across departments</p>
          </div>
        </div>

        <div className="attendance-filters">
          <div className="form-group">
            <label>Select Date</label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Department</label>
            <select value={deptFilter} onChange={(e) => setDeptFilter(e.target.value)}>
              <option value="all">All Departments</option>
              <option value="Engineering">Engineering</option>
              <option value="Human Resources">Human Resources</option>
              <option value="Finance">Finance</option>
              <option value="Marketing">Marketing</option>
            </select>
          </div>

          <div className="form-group">
            <label>Status</label>
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              <option value="all">All Statuses</option>
              <option value="present">Present</option>
              <option value="half_day">Half-day</option>
              <option value="absent">Absent</option>
            </select>
          </div>

          <div className="form-group search-group">
            <label>Search Staff</label>
            <input
              type="text"
              placeholder="Search by name or ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {loading ? (
          <p className="loading-text">Loading attendance roster...</p>
        ) : filteredRecords.length > 0 ? (
          <div className="attendance-table">
            <div className="attendance-table-header">
              <span>Employee</span>
              <span>Department</span>
              <span>Check-in</span>
              <span>Check-out</span>
              <span>Hours</span>
              <span>Status</span>
            </div>

            {filteredRecords.map((rec) => (
              <div key={rec.id} className="attendance-table-row">
                <div className="employee-name">
                  <div className="employee-avatar">
                    {rec.user?.profile?.firstName ? rec.user.profile.firstName[0] : "E"}
                  </div>
                  <div>
                    <strong>{rec.user?.profile?.firstName} {rec.user?.profile?.lastName}</strong>
                    <span className="sub-text">{rec.user?.employeeId}</span>
                  </div>
                </div>

                <span>{rec.user?.profile?.department || "General"}</span>
                <span>{rec.checkIn ? new Date(rec.checkIn).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '--:--'}</span>
                <span>{rec.checkOut ? new Date(rec.checkOut).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '--:--'}</span>
                <span className={rec.totalHours >= 10.0 ? "error-text bold" : ""}>{rec.totalHours} hrs</span>
                <span className={`status-badge ${rec.status?.toLowerCase()}`}>{rec.status}</span>
              </div>
            ))}
          </div>
        ) : (
          <p className="empty-state-text">No attendance records found for {selectedDate}.</p>
        )}
      </div>
    </div>
  );
}

export default AdminAttendance;