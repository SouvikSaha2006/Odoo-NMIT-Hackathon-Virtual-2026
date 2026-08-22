function Dashboard() {
  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div>
          <p className="dashboard-date">
            Monday, August 22, 2026
          </p>
          <h1>
            Good morning, Shriya!
          </h1>
          <p className="dashboard-subtitle">
            Here's today's Work Agenda
          </p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="dashboard-card stat-card">
          <div className="stat-icon">✓</div>
          <div>
            <p>Attendance</p>
            <h3>Present</h3>
            <span className="success-text">
              Today
            </span>
          </div>
        </div>

        <div className="dashboard-card stat-card">
          <div className="stat-icon">◷</div>
          <div>
            <p>Work Hours</p>
            <h3>7h 42m</h3>
            <span>
              Today
            </span>
          </div>
        </div>

        <div className="dashboard-card stat-card">
          <div className="stat-icon">□</div>
          <div>
            <p>Leave Balance</p>
            <h3>12 Days</h3>
            <span>
              Available
            </span>
          </div>
        </div>

        <div className="dashboard-card stat-card">
          <div className="stat-icon">₹</div>
          <div>
            <p>Next Payroll</p>
            <h3>Aug 31</h3>
            <span>
              Upcoming
            </span>
          </div>
        </div>
      </div>

      <div className="dashboard-main-grid">
        <div className="dashboard-card attendance-card">
          <div className="card-header">
            <div>
              <h2>Today's Attendance</h2>
              <p>Track your working hours</p>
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
              <span>Working time</span>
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
              <h2>Leave Balance</h2>
              <p>Your available leave</p>
            </div>
          </div>

          <div className="leave-list">
            <div className="leave-row">
              <span>Casual Leave</span>
              <strong>6 days</strong>
            </div>

            <div className="leave-row">
              <span>Sick Leave</span>
              <strong>4 days</strong>
            </div>

            <div className="leave-row">
              <span>Paid Leave</span>
              <strong>2 days</strong>
            </div>
          </div>

          <button className="secondary-button">
            Apply for Leave
          </button>
        </div>
      </div>

      <div className="dashboard-card recent-leaves">
        <div className="card-header">
          <div>
            <h2>Recent Leave Requests</h2>
            <p>Your latest leave applications</p>
          </div>

          <button className="text-button">
            View all
          </button>
        </div>

        <div className="leave-table">
          <div className="leave-table-header">
            <span>Leave Type</span>
            <span>Date</span>
            <span>Days</span>
            <span>Status</span>
          </div>

          <div className="leave-table-row">
            <span>Casual Leave</span>
            <span>Aug 25 - Aug 26</span>
            <span>2 days</span>

            <span className="status-badge pending">
              Pending
            </span>
          </div>

          <div className="leave-table-row">
            <span>Sick Leave</span>
            <span>Aug 10</span>
            <span>1 day</span>

            <span className="status-badge approved">
              Approved
            </span>
          </div>

          <div className="leave-table-row">
            <span>Paid Leave</span>
            <span>Jul 28 - Jul 29</span>
            <span>2 days</span>
            <span className="status-badge rejected">
              Rejected
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Dashboard;