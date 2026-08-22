function Leave() {
  return (
    <div className="leave-page">
      <div className="page-header">
        <div>
          <p>Leave Management</p>
          <h1>My Leave</h1>
          <span>Apply for leave and track your requests.</span>
        </div>

        <button className="primary-button">
          Apply for Leave
        </button>
      </div>

      <div className="stats-grid">
        <div className="dashboard-card stat-card">
          <div className="stat-icon">□</div>
          <div>
            <p>Casual Leave</p>
            <h3>6 Days</h3>
            <span>Available</span>
          </div>
        </div>


        <div className="dashboard-card stat-card">
          <div className="stat-icon">□</div>
          <div>
            <p>Sick Leave</p>
            <h3>4 Days</h3>
            <span>Available</span>
          </div>
        </div>


        <div className="dashboard-card stat-card">
          <div className="stat-icon">□</div>
          <div>
            <p>Paid Leave</p>
            <h3>2 Days</h3>
            <span>Available</span>
          </div>
        </div>


        <div className="dashboard-card stat-card">
          <div className="stat-icon">□</div>
          <div>
            <p>Total Leave</p>
            <h3>12 Days</h3>
            <span>Available</span>
          </div>
        </div>
      </div>

      <div className="dashboard-card">
        <div className="card-header">
          <div>
            <h2>Apply for Leave</h2>
            <p>Submit a new leave request.</p>
          </div>
        </div>


        <form className="leave-form">
          <div className="form-group">
            <label>Leave Type</label>

            <select>
              <option value="">Select leave type</option>
              <option value="casual">Casual Leave</option>
              <option value="sick">Sick Leave</option>
              <option value="paid">Paid Leave</option>
            </select>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Start Date</label>
              <input
                type="date"
                name="startDate"/>
            </div>

            <div className="form-group">
              <label>End Date</label>
              <input
                type="date"
                name="endDate"/>
            </div>
          </div>

          <div className="form-group">
            <label>Remarks</label>
            <textarea
              placeholder="Enter the reason for your leave..."
              rows="4"
            />
          </div>

          <button
            type="submit"
            className="primary-button">
            Submit Leave Request
          </button>
        </form>
      </div>

      <div className="dashboard-card">
        <div className="card-header">
          <div>
            <h2>Leave History</h2>
            <p>Your previous and current leave requests.</p>
          </div>
        </div>

        <div className="leave-table">
          <div className="leave-table-header">
            <span>Leave Type</span>
            <span>Date Range</span>
            <span>Days</span>
            <span>Applied On</span>
            <span>Status</span>
          </div>


          <div className="leave-table-row">
            <span>Casual Leave</span>
            <span>
              Aug 12 – Aug 13
            </span>
            <span>2 Days</span>
            <span>Aug 08, 2026</span>
            <span className="status-badge approved">
              Approved
            </span>
          </div>


          <div className="leave-table-row">
            <span>Sick Leave</span>
            <span>
              Jul 28 – Jul 29
            </span>
            <span>2 Days</span>
            <span>Jul 27, 2026</span>
            <span className="status-badge rejected">
              Rejected
            </span>
          </div>

          <div className="leave-table-row">
            <span>Paid Leave</span>
            <span>
              Aug 25 – Aug 26
            </span>
            <span>2 Days</span>
            <span>Aug 20, 2026</span>
            <span className="status-badge pending">
              Pending
            </span>
          </div>
        </div>
      </div>

      <div className="dashboard-card">
        <h2>Leave Status</h2>
        <p>
          Your leave requests will be reviewed by the HR/Admin team.
          Once approved or rejected, the status will be updated here.
        </p>
      </div>
    </div>
  );
}
export default Leave;