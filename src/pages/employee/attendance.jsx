import { useEffect, useState } from "react";
import { apiRequest } from "../../api";

function formatTime(value) {
  if (!value) return "--:--";

  return new Date(value).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function Attendance() {
  const [records, setRecords] = useState([]);
  const [today, setToday] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function loadAttendance() {
    try {
      setError("");

      const data = await apiRequest("/attendance/my-history");

      setRecords(data);

      const todayString =
        new Date().toISOString().split("T")[0];

      const current = data.find(
        (item) => item.date === todayString
      );

      setToday(current || null);

    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    loadAttendance();
  }, []);

  async function checkIn() {
    try {
      setLoading(true);
      setError("");

      await apiRequest("/attendance/check-in", {
        method: "POST",
      });

      await loadAttendance();

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function checkOut() {
    try {
      setLoading(true);
      setError("");

      await apiRequest("/attendance/check-out", {
        method: "POST",
      });

      await loadAttendance();

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="attendance-page">

      <div className="page-header">
        <div>
          <p>Attendance</p>
          <h1>My Attendance</h1>
          <span>
            Track your daily and weekly working hours.
          </span>
        </div>

        {!today?.checkIn ? (
          <button
            className="primary-button"
            onClick={checkIn}
            disabled={loading}
          >
            {loading ? "Processing..." : "Check In"}
          </button>
        ) : !today?.checkOut ? (
          <button
            className="primary-button"
            onClick={checkOut}
            disabled={loading}
          >
            {loading ? "Processing..." : "Check Out"}
          </button>
        ) : null}
      </div>

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      <div className="stats-grid">

        <div className="dashboard-card stat-card">
          <div className="stat-icon">✓</div>
          <div>
            <p>Today's Status</p>

            <h3>
              {today?.status || "Not Checked In"}
            </h3>

            <span>
              {new Date().toLocaleDateString()}
            </span>
          </div>
        </div>

        <div className="dashboard-card stat-card">
          <div className="stat-icon">◷</div>

          <div>
            <p>Check In</p>

            <h3>
              {formatTime(today?.checkIn)}
            </h3>
          </div>
        </div>

        <div className="dashboard-card stat-card">
          <div className="stat-icon">◷</div>

          <div>
            <p>Check Out</p>

            <h3>
              {formatTime(today?.checkOut)}
            </h3>
          </div>
        </div>

        <div className="dashboard-card stat-card">
          <div className="stat-icon">◷</div>

          <div>
            <p>Total Hours</p>

            <h3>
              {today?.totalHours || 0}h
            </h3>
          </div>
        </div>

      </div>

      <div className="dashboard-card">

        <div className="card-header">
          <div>
            <h2>Attendance History</h2>
            <p>Your recorded attendance</p>
          </div>
        </div>

        <div className="attendance-table">

          <div className="attendance-table-header">
            <span>Date</span>
            <span>Check-in</span>
            <span>Check-out</span>
            <span>Hours</span>
            <span>Status</span>
          </div>

          {records.length === 0 ? (
            <p>No attendance records yet.</p>
          ) : (
            records.map((record) => (
              <div
                className="attendance-table-row"
                key={record.id}
              >
                <span>{record.date}</span>

                <span>
                  {formatTime(record.checkIn)}
                </span>

                <span>
                  {formatTime(record.checkOut)}
                </span>

                <span>
                  {record.totalHours || 0}h
                </span>

                <span className="status-badge present">
                  {record.status}
                </span>
              </div>
            ))
          )}

        </div>
      </div>

    </div>
  );
}

export default Attendance;
