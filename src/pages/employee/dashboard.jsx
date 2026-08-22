import { useEffect, useState } from "react";
import { apiRequest } from "../../api";
import { getUser } from "../../api";

function Dashboard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  const user = getUser();

  useEffect(() => {
    async function loadDashboard() {
      try {
        const result =
          await apiRequest("/employee/dashboard");

        setData(result);
      } catch (err) {
        setError(err.message);
      }
    }

    loadDashboard();
  }, []);

  const attendance =
    data?.todayAttendance || {};

  return (
    <div className="dashboard">

      <div className="dashboard-header">
        <div>

          <p className="dashboard-date">
            {new Date().toLocaleDateString(
              "en-IN",
              {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              }
            )}
          </p>

          <h1>
            Good morning,{" "}
            {data?.name ||
              user?.firstName ||
              "Employee"}
            !
          </h1>

          <p className="dashboard-subtitle">
            Here's today's work overview.
          </p>

        </div>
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
            <p>Attendance</p>

            <h3>
              {attendance.status ||
                "Not Checked In"}
            </h3>

            <span>
              Today
            </span>
          </div>
        </div>


        <div className="dashboard-card stat-card">
          <div className="stat-icon">◷</div>

          <div>
            <p>Work Hours</p>

            <h3>
              {attendance.totalHours || 0}h
            </h3>

            <span>
              Today
            </span>
          </div>
        </div>


        <div className="dashboard-card stat-card">
          <div className="stat-icon">□</div>

          <div>
            <p>Pending Leaves</p>

            <h3>
              {data?.pendingLeavesCount || 0}
            </h3>

            <span>
              Requests
            </span>
          </div>
        </div>


        <div className="dashboard-card stat-card">
          <div className="stat-icon">₹</div>

          <div>
            <p>Department</p>

            <h3>
              {data?.department || "General"}
            </h3>

            <span>
              {data?.jobTitle || "Employee"}
            </span>
          </div>
        </div>

      </div>


      <div className="dashboard-card">

        <div className="card-header">
          <div>
            <h2>Today's Attendance</h2>

            <p>
              Live attendance information
            </p>
          </div>

          <span className="status-badge present">
            {attendance.status ||
              "Not Checked In"}
          </span>
        </div>

        <div className="attendance-times">

          <div>
            <span>Check-in</span>

            <strong>
              {attendance.checkIn
                ? new Date(
                    attendance.checkIn
                  ).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })
                : "--:--"}
            </strong>
          </div>

          <div>
            <span>Check-out</span>

            <strong>
              {attendance.checkOut
                ? new Date(
                    attendance.checkOut
                  ).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })
                : "--:--"}
            </strong>
          </div>

          <div>
            <span>Total Hours</span>

            <strong>
              {attendance.totalHours || 0}h
            </strong>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;
