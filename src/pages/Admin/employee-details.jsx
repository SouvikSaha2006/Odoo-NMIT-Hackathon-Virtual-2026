function EmployeeDetail() {
  return (
    <div className="employee-detail-page">

      {/* Header */}

      <div className="page-header">

        <div>
          <p>HR Management / Employees</p>
          <h1>Employee Details</h1>
          <span>View and manage employee information.</span>
        </div>

        <div className="page-actions">
          <button className="secondary-button">
            Cancel
          </button>

          <button className="primary-button">
            Save Changes
          </button>
        </div>

      </div>


      {/* Employee Summary */}

      <div className="dashboard-card employee-summary">

        <div className="employee-profile-avatar">
          RS
        </div>

        <div>
          <h2>Rahul Sharma</h2>
          <p>EMP001 • Software Developer</p>
          <span>Engineering Department</span>
        </div>

        <span className="status-badge present">
          Active
        </span>

      </div>


      {/* Personal Information */}

      <div className="dashboard-card">

        <div className="card-header">
          <div>
            <h2>Personal Information</h2>
            <p>Employee's personal details.</p>
          </div>
        </div>


        <div className="profile-grid">

          <div className="form-group">
            <label>Employee ID</label>

            <input
              type="text"
              value="EMP001"
              readOnly
            />
          </div>


          <div className="form-group">
            <label>Full Name</label>

            <input
              type="text"
              defaultValue="Rahul Sharma"
            />
          </div>


          <div className="form-group">
            <label>Email</label>

            <input
              type="email"
              defaultValue="rahul@example.com"
            />
          </div>


          <div className="form-group">
            <label>Phone</label>

            <input
              type="tel"
              defaultValue="+91 98765 43210"
            />
          </div>


          <div className="form-group">
            <label>Date of Birth</label>

            <input
              type="date"
              defaultValue="2000-06-15"
            />
          </div>


          <div className="form-group">
            <label>Address</label>

            <input
              type="text"
              defaultValue="Bengaluru, Karnataka"
            />
          </div>

        </div>

      </div>


      {/* Job Information */}

      <div className="dashboard-card">

        <div className="card-header">
          <div>
            <h2>Job Information</h2>
            <p>Employee's employment details.</p>
          </div>
        </div>


        <div className="profile-grid">

          <div className="form-group">
            <label>Department</label>

            <select defaultValue="engineering">
              <option value="engineering">Engineering</option>
              <option value="finance">Finance</option>
              <option value="hr">HR</option>
              <option value="marketing">Marketing</option>
            </select>
          </div>


          <div className="form-group">
            <label>Job Position</label>

            <input
              type="text"
              defaultValue="Software Developer"
            />
          </div>


          <div className="form-group">
            <label>Manager</label>

            <input
              type="text"
              defaultValue="Priya Menon"
            />
          </div>


          <div className="form-group">
            <label>Joining Date</label>

            <input
              type="date"
              defaultValue="2025-07-10"
            />
          </div>


          <div className="form-group">
            <label>Employment Type</label>

            <select defaultValue="full-time">
              <option value="full-time">Full Time</option>
              <option value="part-time">Part Time</option>
              <option value="contract">Contract</option>
              <option value="intern">Intern</option>
            </select>
          </div>


          <div className="form-group">
            <label>Work Location</label>

            <input
              type="text"
              defaultValue="Bengaluru"
            />
          </div>

        </div>

      </div>


      {/* Salary Information */}

      <div className="dashboard-card">

        <div className="card-header">
          <div>
            <h2>Salary Structure</h2>
            <p>Manage the employee's salary information.</p>
          </div>
        </div>


        <div className="profile-grid">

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

      </div>


      {/* Documents */}

      <div className="dashboard-card">

        <div className="card-header">
          <div>
            <h2>Employee Documents</h2>
            <p>Documents associated with this employee.</p>
          </div>

          <button className="secondary-button">
            + Upload Document
          </button>
        </div>


        <div className="document-list">

          <div className="document-item">
            <div>
              <strong>Identity Proof</strong>
              <span>PAN / Government ID</span>
            </div>

            <button className="secondary-button">
              View
            </button>
          </div>


          <div className="document-item">
            <div>
              <strong>Offer Letter</strong>
              <span>Employment offer document</span>
            </div>

            <button className="secondary-button">
              View
            </button>
          </div>


          <div className="document-item">
            <div>
              <strong>Employment Agreement</strong>
              <span>Signed agreement</span>
            </div>

            <button className="secondary-button">
              View
            </button>
          </div>

        </div>

      </div>


      {/* Account Status */}

      <div className="dashboard-card">

        <div className="card-header">
          <div>
            <h2>Account Status</h2>
            <p>Manage employee account access.</p>
          </div>
        </div>


        <div className="profile-grid">

          <div className="form-group">
            <label>Account Status</label>

            <select defaultValue="active">
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>


          <div className="form-group">
            <label>Role</label>

            <select defaultValue="employee">
              <option value="employee">Employee</option>
              <option value="admin">Admin / HR</option>
            </select>
          </div>

        </div>

      </div>

    </div>
  );
}

export default EmployeeDetail;