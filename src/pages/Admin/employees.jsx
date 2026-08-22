function Employees() {
  return (
    <div className="employees-page">

      {/* Page Header */}

      <div className="page-header">
        <div>
          <p>HR Management</p>
          <h1>Employees</h1>
          <span>Manage your organization's employees.</span>
        </div>

        <button className="primary-button">
          + Add Employee
        </button>
      </div>


      {/* Employee Statistics */}

      <div className="stats-grid">

        <div className="dashboard-card stat-card">
          <div className="stat-icon">👥</div>

          <div>
            <p>Total Employees</p>
            <h3>128</h3>
            <span>All employees</span>
          </div>
        </div>


        <div className="dashboard-card stat-card">
          <div className="stat-icon">✓</div>

          <div>
            <p>Active</p>
            <h3>124</h3>
            <span>Currently active</span>
          </div>
        </div>


        <div className="dashboard-card stat-card">
          <div className="stat-icon">○</div>

          <div>
            <p>On Leave</p>
            <h3>8</h3>
            <span>Currently on leave</span>
          </div>
        </div>


        <div className="dashboard-card stat-card">
          <div className="stat-icon">+</div>

          <div>
            <p>New This Month</p>
            <h3>6</h3>
            <span>Recently joined</span>
          </div>
        </div>

      </div>


      {/* Employee List */}

      <div className="dashboard-card">

        <div className="card-header">

          <div>
            <h2>Employee Directory</h2>
            <p>View and manage employee information.</p>
          </div>

          <button className="secondary-button">
            Export
          </button>

        </div>


        {/* Search and Filters */}

        <div className="employee-filters">

          <input
            type="text"
            placeholder="Search employees..."
          />

          <select>
            <option value="">All Departments</option>
            <option value="engineering">Engineering</option>
            <option value="finance">Finance</option>
            <option value="hr">HR</option>
            <option value="marketing">Marketing</option>
          </select>

          <select>
            <option value="">All Status</option>
            <option value="active">Active</option>
            <option value="leave">On Leave</option>
            <option value="inactive">Inactive</option>
          </select>

        </div>


        {/* Table */}

        <div className="employee-table">

          <div className="employee-table-header">
            <span>Employee</span>
            <span>Employee ID</span>
            <span>Department</span>
            <span>Position</span>
            <span>Status</span>
            <span>Action</span>
          </div>


          <div className="employee-table-row">

            <div className="employee-name">
              <div className="employee-avatar">RS</div>

              <div>
                <strong>Rahul Sharma</strong>
                <span>rahul@example.com</span>
              </div>
            </div>

            <span>EMP001</span>

            <span>Engineering</span>

            <span>Software Developer</span>

            <span className="status-badge present">
              Active
            </span>

            <button className="text-button">
              View
            </button>

          </div>


          <div className="employee-table-row">

            <div className="employee-name">
              <div className="employee-avatar">AR</div>

              <div>
                <strong>Ananya Rao</strong>
                <span>ananya@example.com</span>
              </div>
            </div>

            <span>EMP002</span>

            <span>Finance</span>

            <span>Accountant</span>

            <span className="status-badge present">
              Active
            </span>

            <button className="text-button">
              View
            </button>

          </div>


          <div className="employee-table-row">

            <div className="employee-name">
              <div className="employee-avatar">AK</div>

              <div>
                <strong>Arjun Kumar</strong>
                <span>arjun@example.com</span>
              </div>
            </div>

            <span>EMP003</span>

            <span>Marketing</span>

            <span>Marketing Executive</span>

            <span className="status-badge pending">
              On Leave
            </span>

            <button className="text-button">
              View
            </button>

          </div>


          <div className="employee-table-row">

            <div className="employee-name">
              <div className="employee-avatar">NP</div>

              <div>
                <strong>Neha Patel</strong>
                <span>neha@example.com</span>
              </div>
            </div>

            <span>EMP004</span>

            <span>HR</span>

            <span>HR Executive</span>

            <span className="status-badge present">
              Active
            </span>

            <button className="text-button">
              View
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Employees;