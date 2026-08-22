function AdminPayroll() {
  return (
    <div className="admin-payroll-page">

      {/* Page Header */}

      <div className="page-header">
        <div>
          <p>HR Management</p>
          <h1>Payroll Management</h1>
          <span>
            Manage employee salary structures and payroll records.
          </span>
        </div>

        <button className="secondary-button">
          Export Payroll
        </button>
      </div>


      {/* Payroll Statistics */}

      <div className="stats-grid">

        <div className="dashboard-card stat-card">
          <div className="stat-icon">₹</div>

          <div>
            <p>Total Payroll</p>
            <h3>₹57.6L</h3>
            <span>Monthly payroll</span>
          </div>
        </div>


        <div className="dashboard-card stat-card">
          <div className="stat-icon">👥</div>

          <div>
            <p>Employees</p>
            <h3>128</h3>
            <span>On payroll</span>
          </div>
        </div>


        <div className="dashboard-card stat-card">
          <div className="stat-icon">✓</div>

          <div>
            <p>Processed</p>
            <h3>122</h3>
            <span>This month</span>
          </div>
        </div>


        <div className="dashboard-card stat-card">
          <div className="stat-icon">◷</div>

          <div>
            <p>Pending</p>
            <h3>6</h3>
            <span>Needs processing</span>
          </div>
        </div>

      </div>


      {/* Payroll Records */}

      <div className="dashboard-card">

        <div className="card-header">

          <div>
            <h2>Employee Payroll</h2>
            <p>
              View and manage employee salary information.
            </p>
          </div>

        </div>


        {/* Filters */}

        <div className="employee-filters">

          <input
            type="text"
            placeholder="Search employee..."
          />

          <select>
            <option value="">All Departments</option>
            <option value="engineering">Engineering</option>
            <option value="finance">Finance</option>
            <option value="hr">HR</option>
            <option value="marketing">Marketing</option>
          </select>

          <select>
            <option value="">All Statuses</option>
            <option value="processed">Processed</option>
            <option value="pending">Pending</option>
          </select>

        </div>


        {/* Payroll Table */}

        <div className="payroll-table">

          <div className="payroll-table-header">
            <span>Employee</span>
            <span>Department</span>
            <span>Basic Salary</span>
            <span>Allowances</span>
            <span>Gross Salary</span>
            <span>Status</span>
            <span>Action</span>
          </div>


          <div className="payroll-table-row">

            <div className="employee-name">
              <div className="employee-avatar">
                RS
              </div>

              <div>
                <strong>Rahul Sharma</strong>
                <span>EMP001</span>
              </div>
            </div>

            <span>Engineering</span>

            <span>₹35,000</span>

            <span>₹10,000</span>

            <span>₹45,000</span>

            <span className="status-badge approved">
              Processed
            </span>

            <button className="text-button">
              Edit
            </button>

          </div>


          <div className="payroll-table-row">

            <div className="employee-name">
              <div className="employee-avatar">
                AR
              </div>

              <div>
                <strong>Ananya Rao</strong>
                <span>EMP002</span>
              </div>
            </div>

            <span>Finance</span>

            <span>₹40,000</span>

            <span>₹12,000</span>

            <span>₹52,000</span>

            <span className="status-badge approved">
              Processed
            </span>

            <button className="text-button">
              Edit
            </button>

          </div>


          <div className="payroll-table-row">

            <div className="employee-name">
              <div className="employee-avatar">
                AK
              </div>

              <div>
                <strong>Arjun Kumar</strong>
                <span>EMP003</span>
              </div>
            </div>

            <span>Marketing</span>

            <span>₹30,000</span>

            <span>₹8,000</span>

            <span>₹38,000</span>

            <span className="status-badge pending">
              Pending
            </span>

            <button className="text-button">
              Edit
            </button>

          </div>


          <div className="payroll-table-row">

            <div className="employee-name">
              <div className="employee-avatar">
                NP
              </div>

              <div>
                <strong>Neha Patel</strong>
                <span>EMP004</span>
              </div>
            </div>

            <span>HR</span>

            <span>₹32,000</span>

            <span>₹9,000</span>

            <span>₹41,000</span>

            <span className="status-badge approved">
              Processed
            </span>

            <button className="text-button">
              Edit
            </button>

          </div>

        </div>

      </div>


      {/* Salary Structure Editor */}

      <div className="dashboard-card">

        <div className="card-header">

          <div>
            <h2>Salary Structure</h2>
            <p>
              Edit salary components for an employee.
            </p>
          </div>

        </div>


        <div className="profile-grid">

          <div className="form-group">
            <label>Employee</label>

            <select defaultValue="emp001">
              <option value="emp001">
                Rahul Sharma — EMP001
              </option>

              <option value="emp002">
                Ananya Rao — EMP002
              </option>

              <option value="emp003">
                Arjun Kumar — EMP003
              </option>
            </select>
          </div>


          <div className="form-group">
            <label>Basic Salary</label>

            <input
              type="number"
              defaultValue="35000"
            />
          </div>


          <div className="form-group">
            <label>House Rent Allowance</label>

            <input
              type="number"
              defaultValue="5000"
            />
          </div>


          <div className="form-group">
            <label>Travel Allowance</label>

            <input
              type="number"
              defaultValue="2500"
            />
          </div>


          <div className="form-group">
            <label>Other Allowances</label>

            <input
              type="number"
              defaultValue="2500"
            />
          </div>


          <div className="form-group">
            <label>Gross Salary</label>

            <input
              type="number"
              value="45000"
              readOnly
            />
          </div>

        </div>


        <button className="primary-button">
          Save Salary Structure
        </button>

      </div>


      {/* Payroll Information */}

      <div className="dashboard-card">

        <h2>Payroll Information</h2>

        <p>
          Salary changes made by HR/Admin will be reflected
          in the employee's payroll information after the
          backend update is completed.
        </p>

      </div>

    </div>
  );
}

export default AdminPayroll;