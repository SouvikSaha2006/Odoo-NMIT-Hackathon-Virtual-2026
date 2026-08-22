function Attendance() {
  return (
    <div className="attendance-page">
      <div className="page-header">
        <div>
          <p>Attendance</p>
          <h1>My Attendance</h1>
          <span>Track your daily and weekly working hours.</span>
        </div>

        <button className="primary-button">
          Check In
        </button>
      </div>

      <div className="stats-grid">
        <div className="dashboard-card stat-card">
          <div className="stat-icon">✓</div>

          <div>
            <p>Today's Status</p>
            <h3>Present</h3>
            <span>August 22</span>
          </div>
        </div>

        <div className="dashboard-card stat-card">
          <div className="stat-icon">◷</div>

          <div>
            <p>Check In</p>
            <h3>09:12 AM</h3>
            <span>On time</span>
          </div>
        </div>

        <div className="dashboard-card stat-card">
          <div className="stat-icon">◷</div>

          <div>
            <p>Working Hours</p>
            <h3>7h 42m</h3>
            <span>Today</span>
          </div>
        </div>

        <div className="dashboard-card stat-card">
          <div className="stat-icon">◷</div>

          <div>
            <p>Weekly Hours</p>
            <h3>38h 15m</h3>
            <span>This week</span>
          </div>
        </div>

      </div>

      <div className="dashboard-card attendance-detail">
        <div className="card-header">
          <div>
            <h2>Today's Attendance</h2>
            <p>August 22, 2026</p>
          </div>
          <span className="status-badge present">
            Present
          </span>
        </div>

        <div className="attendance-times">
          <div>
            <span>Check-in</span>
            <strong>09:12 AM</strong>
          </div>

          <div>
            <span>Check-out</span>
            <strong>--:--</strong>
          </div>

          <div>
            <span>Total Hours</span>
            <strong>7h 42m</strong>
          </div>
        </div>

        <button className="primary-button">
          Check Out
        </button>
      </div>

      <div className="dashboard-card">
        <div className="card-header">
          <div>
            <h2>Weekly Attendance</h2>
            <p>Your attendance for this week</p>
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

          <div className="attendance-table-row">
            <span>Monday, Aug 18</span>
            <span>09:05 AM</span>
            <span>05:30 PM</span>
            <span>8h 25m</span>

            <span className="status-badge present">
              Present
            </span>
          </div>

          <div className="attendance-table-row">
            <span>Tuesday, Aug 19</span>
            <span>09:15 AM</span>
            <span>05:20 PM</span>
            <span>8h 05m</span>

            <span className="status-badge present">
              Present
            </span>
          </div>

          <div className="attendance-table-row">
            <span>Wednesday, Aug 20</span>
            <span>09:10 AM</span>
            <span>01:30 PM</span>
            <span>4h 20m</span>

            <span className="status-badge pending">
              Half-day
            </span>
          </div>

          <div className="attendance-table-row">
            <span>Thursday, Aug 21</span>
            <span>09:08 AM</span>
            <span>05:35 PM</span>
            <span>8h 27m</span>

            <span className="status-badge present">
              Present
            </span>
          </div>

          <div className="attendance-table-row">
            <span>Friday, Aug 22</span>
            <span>09:12 AM</span>
            <span>--:--</span>
            <span>7h 42m</span>

            <span className="status-badge present">
              Present
            </span>
          </div>
        </div>
      </div>

      <div className="dashboard-card attendance-legend">
        <h2>Attendance Status</h2>
        <div className="legend-items">
          <span>
            <span className="status-badge present">
              Present
            </span>
          </span>

          <span>
            <span className="status-badge pending">
              Half-day
            </span>
          </span>

          <span>
            <span className="status-badge rejected">
              Absent
            </span>
          </span>

          <span>
            <span className="status-badge approved">
              Leave
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}
export default Attendance;