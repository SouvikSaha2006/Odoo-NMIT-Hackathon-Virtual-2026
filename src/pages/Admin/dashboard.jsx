function AdminDashboard() {
  return (
    <div className="admin-dashboard">

      {/* Page Header */}

      <div className="page-header">
        <div>
          <p>HR Management</p>
          <h1>Good morning, Admin!</h1>
          <span>Here's today's workforce overview.</span>
        </div>
      </div>


      {/* Workforce Statistics */}

      <div className="stats-grid">

        <div className="dashboard-card stat-card">
          <div className="stat-icon">👥</div>

          <div>
            <p>Total Employees</p>
            <h3>128</h3>
            <span>Active employees</span>
          </div>
        </div>


        <div className="dashboard-card stat-card">
          <div className="stat-icon">✓</div>

          <div>
            <p>Present Today</p>
            <h3>112</h3>
            <span>87.5% attendance</span>
          </div>
        </div>


        <div className="dashboard-card stat-card">
          <div className="stat-icon">□</div>

          <div>
            <p>On Leave</p>
            <h3>8</h3>
            <span>Today</span>
          </div>
        </div>


        <div className="dashboard-card stat-card">
          <div className="stat-icon">◷</div>

          <div>
            <p>Pending Requests</p>
            <h3>6</h3>
            <span>Needs attention</span>
          </div>
        </div>

      </div>


      {/* Today's Workforce */}

      <div className="dashboard-card">

        <div className="card-header">
          <div>
            <h2>Today's Workforce</h2>
            <p>Current attendance overview.</p>
          </div>

          <span className="status-badge present">
            Live
          </span>
        </div>


        <div className="workforce-stats">

          <div>
            <span>Present</span>
            <strong>112</strong>
          </div>

          <div>
            <span>Absent</span>
            <strong>8</strong>
          </div>

          <div>
            <span>On Leave</span>
            <strong>8</strong>
          </div>

        </div>

      </div>


      {/* Pending Leave Requests */}

      <div className="dashboard-card">

        <div className="card-header">

          <div>
            <h2>Pending Leave Requests</h2>
            <p>Requests waiting for HR approval.</p>
          </div>

          <button className="secondary-button">
            View All
          </button>

        </div>


        <div className="request-list">

          <div className="request-item">

            <div>
              <strong>Rahul Sharma</strong>
              <span>Casual Leave • Aug 25 – Aug 26</span>
            </div>

            <span className="status-badge pending">
              Pending
            </span>

          </div>


          <div className="request-item">

            <div>
              <strong>Ananya Rao</strong>
              <span>Sick Leave • Aug 23</span>
            </div>

            <span className="status-badge pending">
              Pending
            </span>

          </div>


          <div className="request-item">

            <div>
              <strong>Arjun Kumar</strong>
              <span>Paid Leave • Aug 28 – Aug 30</span>
            </div>

            <span className="status-badge pending">
              Pending
            </span>

          </div>

        </div>

      </div>


      {/* Recent Employees */}

      <div className="dashboard-card">

        <div className="card-header">

          <div>
            <h2>Recent Employees</h2>
            <p>Recently added employees.</p>
          </div>

          <button className="secondary-button">
            View Employees
          </button>

        </div>


        <div className="employee-list">

          <div className="employee-item">
            <div>
              <strong>Priya Menon</strong>
              <span>Engineering • Software Developer</span>
            </div>

            <span>EMP124</span>
          </div>


          <div className="employee-item">
            <div>
              <strong>Vikram Singh</strong>
              <span>Finance • Accountant</span>
            </div>

            <span>EMP125</span>
          </div>


          <div className="employee-item">
            <div>
              <strong>Neha Patel</strong>
              <span>HR • HR Executive</span>
            </div>

            <span>EMP126</span>
          </div>

        </div>

      </div>


      {/* Quick Actions */}

      <div className="dashboard-card">

        <div className="card-header">
          <div>
            <h2>Quick Actions</h2>
            <p>Frequently used HR actions.</p>
          </div>
        </div>


        <div className="quick-actions">

          <button className="secondary-button">
            Manage Employees
          </button>

          <button className="secondary-button">
            Review Attendance
          </button>

          <button className="secondary-button">
            Approve Leave
          </button>

          <button className="secondary-button">
            Manage Payroll
          </button>

        </div>

      </div>

    </div>
  );
}

export default AdminDashboard;