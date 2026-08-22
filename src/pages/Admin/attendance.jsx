function AdminAttendance() {
  return (
    <div className="admin-attendance-page">

      {/* Page Header */}

      <div className="page-header">
        <div>
          <p>HR Management</p>
          <h1>Attendance Management</h1>
          <span>Monitor attendance across the organization.</span>
        </div>

        <button className="secondary-button">
          Export Report
        </button>
      </div>


      {/* Statistics */}

      <div className="stats-grid">

        <div className="dashboard-card stat-card">
          <div className="stat-icon">👥</div>

          <div>
            <p>Total Employees</p>
            <h3>128</h3>
            <span>Today's roster</span>
          </div>
        </div>


        <div className="dashboard-card stat-card">
          <div className="stat-icon">✓</div>

          <div>
            <p>Present</p>
            <h3>112</h3>
            <span>87.5% of employees</span>
          </div>
        </div>


        <div className="dashboard-card stat-card">
          <div className="stat-icon">◷</div>

          <div>
            <p>Half-day</p>
            <h3>3</h3>
            <span>Today</span>
          </div>
        </div>


        <div className="dashboard-card stat-card">
          <div className="stat-icon">□</div>

          <div>
            <p>Absent</p>
            <h3>5</h3>
            <span>Today</span>
          </div>
        </div>

      </div>


      {/* Filters */}

      <div className="dashboard-card">

        <div className="card-header">

          <div>
            <h2>Attendance Records</h2>
            <p>View employee attendance for a selected date.</p>
          </div>

        </div>


        <div className="attendance-filters">

          <div className="form-group">
            <label>Date</label>

            <input
              type="date"
              defaultValue="2026-08-22"
            />
          </div>


          <div className="form-group">
            <label>Department</label>

            <select>
              <option value="">All Departments</option>
              <option value="engineering">Engineering</option>
              <option value="finance">Finance</option>
              <option value="hr">HR</option>
              <option value="marketing">Marketing</option>
            </select>
          </div>


          <div className="form-group">
            <label>Status</label>

            <select>
              <option value="">All Statuses</option>
              <option value="present">Present</option>
              <option value="absent">Absent</option>
              <option value="half-day">Half-day</option>
              <option value="leave">Leave</option>
            </select>
          </div>


          <div className="form-group">
            <label>Search</label>

            <input
              type="text"
              placeholder="Search employee..."
            />
          </div>

        </div>


        {/* Attendance Table */}

        <div className="attendance-table">

          <div className="attendance-table-header">
            <span>Employee</span>
            <span>Department</span>
            <span>Check-in</span>
            <span>Check-out</span>
            <span>Hours</span>
            <span>Status</span>
          </div>


          <div className="attendance-table-row">

            <div className="employee-name">
              <div className="employee-avatar">RS</div>

              <div>
                <strong>Rahul Sharma</strong>
                <span>EMP001</span>
              </div>
            </div>

            <span>Engineering</span>

            <span>09:05 AM</span>

            <span>05:30 PM</span>

            <span>8h 25m</span>

            <span className="status-badge present">
              Present
            </span>

          </div>


          <div className="attendance-table-row">

            <div className="employee-name">
              <div className="employee-avatar">AR</div>

              <div>
                <strong>Ananya Rao</strong>
                <span>EMP002</span>
              </div>
            </div>

            <span>Finance</span>

            <span>09:15 AM</span>

            <span>05:20 PM</span>

            <span>8h 05m</span>

            <span className="status-badge present">
              Present
            </span>

          </div>


          <div className="attendance-table-row">

            <div className="employee-name">
              <div className="employee-avatar">AK</div>

              <div>
                <strong>Arjun Kumar</strong>
                <span>EMP003</span>
              </div>
            </div>

            <span>Marketing</span>

            <span>09:10 AM</span>

            <span>01:30 PM</span>

            <span>4h 20m</span>

            <span className="status-badge pending">
              Half-day
            </span>

          </div>


          <div className="attendance-table-row">

            <div className="employee-name">
              <div className="employee-avatar">NP</div>

              <div>
                <strong>Neha Patel</strong>
                <span>EMP004</span>
              </div>
            </div>

            <span>HR</span>

            <span>--:--</span>

            <span>--:--</span>

            <span>0h</span>

            <span className="status-badge rejected">
              Absent
            </span>

          </div>


          <div className="attendance-table-row">

            <div className="employee-name">
              <div className="employee-avatar">PM</div>

              <div>
                <strong>Priya Menon</strong>
                <span>EMP005</span>
              </div>
            </div>

            <span>Engineering</span>

            <span>--:--</span>

            <span>--:--</span>

            <span>0h</span>

            <span className="status-badge approved">
              Leave
            </span>

          </div>

        </div>

      </div>


      {/* Attendance Summary */}

      <div className="dashboard-card">

        <div className="card-header">
          <div>
            <h2>Attendance Summary</h2>
            <p>Today's workforce attendance breakdown.</p>
          </div>
        </div>


        <div className="workforce-stats">

          <div>
            <span>Present</span>
            <strong>112</strong>
          </div>

          <div>
            <span>Half-day</span>
            <strong>3</strong>
          </div>

          <div>
            <span>Absent</span>
            <strong>5</strong>
          </div>

          <div>
            <span>On Leave</span>
            <strong>8</strong>
          </div>

        </div>

      </div>

    </div>
  );
}

export default AdminAttendance;