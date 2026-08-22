function LeaveApprovals() {
  return (
    <div className="leave-approvals-page">

      {/* Page Header */}

      <div className="page-header">
        <div>
          <p>HR Management</p>
          <h1>Leave Approvals</h1>
          <span>
            Review and manage employee leave requests.
          </span>
        </div>

        <button className="secondary-button">
          Export Report
        </button>
      </div>


      {/* Statistics */}

      <div className="stats-grid">

        <div className="dashboard-card stat-card">
          <div className="stat-icon">◷</div>

          <div>
            <p>Pending</p>
            <h3>6</h3>
            <span>Needs review</span>
          </div>
        </div>


        <div className="dashboard-card stat-card">
          <div className="stat-icon">✓</div>

          <div>
            <p>Approved</p>
            <h3>42</h3>
            <span>This month</span>
          </div>
        </div>


        <div className="dashboard-card stat-card">
          <div className="stat-icon">×</div>

          <div>
            <p>Rejected</p>
            <h3>5</h3>
            <span>This month</span>
          </div>
        </div>


        <div className="dashboard-card stat-card">
          <div className="stat-icon">□</div>

          <div>
            <p>On Leave Today</p>
            <h3>8</h3>
            <span>Employees</span>
          </div>
        </div>

      </div>


      {/* Filters */}

      <div className="dashboard-card">

        <div className="card-header">

          <div>
            <h2>Leave Requests</h2>
            <p>
              Review employee leave applications.
            </p>
          </div>

        </div>


        <div className="leave-filters">

          <div className="form-group">
            <label>Status</label>

            <select>
              <option value="">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>


          <div className="form-group">
            <label>Leave Type</label>

            <select>
              <option value="">All Types</option>
              <option value="casual">Casual Leave</option>
              <option value="sick">Sick Leave</option>
              <option value="paid">Paid Leave</option>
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


        {/* Leave Request List */}

        <div className="request-list">


          {/* Request 1 */}

          <div className="leave-request-card">

            <div className="request-employee">

              <div className="employee-avatar">
                RS
              </div>

              <div>
                <strong>Rahul Sharma</strong>
                <span>EMP001 • Engineering</span>
              </div>

            </div>


            <div className="request-details">

              <div>
                <label>Leave Type</label>
                <strong>Casual Leave</strong>
              </div>

              <div>
                <label>Dates</label>
                <strong>Aug 25 – Aug 26</strong>
              </div>

              <div>
                <label>Duration</label>
                <strong>2 Days</strong>
              </div>

              <div>
                <label>Applied On</label>
                <strong>Aug 20, 2026</strong>
              </div>

            </div>


            <div className="request-reason">

              <label>Reason</label>

              <p>
                Personal work that requires my attention.
              </p>

            </div>


            <div className="request-status">

              <span className="status-badge pending">
                Pending
              </span>

              <div className="request-actions">

                <button className="primary-button">
                  Approve
                </button>

                <button className="secondary-button">
                  Reject
                </button>

              </div>

            </div>

          </div>


          {/* Request 2 */}

          <div className="leave-request-card">

            <div className="request-employee">

              <div className="employee-avatar">
                AR
              </div>

              <div>
                <strong>Ananya Rao</strong>
                <span>EMP002 • Finance</span>
              </div>

            </div>


            <div className="request-details">

              <div>
                <label>Leave Type</label>
                <strong>Sick Leave</strong>
              </div>

              <div>
                <label>Dates</label>
                <strong>Aug 23</strong>
              </div>

              <div>
                <label>Duration</label>
                <strong>1 Day</strong>
              </div>

              <div>
                <label>Applied On</label>
                <strong>Aug 21, 2026</strong>
              </div>

            </div>


            <div className="request-reason">

              <label>Reason</label>

              <p>
                Medical appointment and recovery.
              </p>

            </div>


            <div className="request-status">

              <span className="status-badge pending">
                Pending
              </span>

              <div className="request-actions">

                <button className="primary-button">
                  Approve
                </button>

                <button className="secondary-button">
                  Reject
                </button>

              </div>

            </div>

          </div>


          {/* Request 3 */}

          <div className="leave-request-card">

            <div className="request-employee">

              <div className="employee-avatar">
                AK
              </div>

              <div>
                <strong>Arjun Kumar</strong>
                <span>EMP003 • Marketing</span>
              </div>

            </div>


            <div className="request-details">

              <div>
                <label>Leave Type</label>
                <strong>Paid Leave</strong>
              </div>

              <div>
                <label>Dates</label>
                <strong>Aug 28 – Aug 30</strong>
              </div>

              <div>
                <label>Duration</label>
                <strong>3 Days</strong>
              </div>

              <div>
                <label>Applied On</label>
                <strong>Aug 19, 2026</strong>
              </div>

            </div>


            <div className="request-reason">

              <label>Reason</label>

              <p>
                Family function outside the city.
              </p>

            </div>


            <div className="request-status">

              <span className="status-badge pending">
                Pending
              </span>

              <div className="request-actions">

                <button className="primary-button">
                  Approve
                </button>

                <button className="secondary-button">
                  Reject
                </button>

              </div>

            </div>

          </div>


          {/* Request 4 */}

          <div className="leave-request-card">

            <div className="request-employee">

              <div className="employee-avatar">
                NP
              </div>

              <div>
                <strong>Neha Patel</strong>
                <span>EMP004 • HR</span>
              </div>

            </div>


            <div className="request-details">

              <div>
                <label>Leave Type</label>
                <strong>Casual Leave</strong>
              </div>

              <div>
                <label>Dates</label>
                <strong>Aug 15 – Aug 16</strong>
              </div>

              <div>
                <label>Duration</label>
                <strong>2 Days</strong>
              </div>

              <div>
                <label>Applied On</label>
                <strong>Aug 10, 2026</strong>
              </div>

            </div>


            <div className="request-reason">

              <label>Reason</label>

              <p>
                Personal leave.
              </p>

            </div>


            <div className="request-status">

              <span className="status-badge approved">
                Approved
              </span>

            </div>

          </div>

        </div>

      </div>


      {/* Approval Information */}

      <div className="dashboard-card">

        <h2>Approval Guidelines</h2>

        <p>
          Review the employee's leave type, dates, duration,
          available leave balance, and reason before approving
          or rejecting a request.
        </p>

      </div>

    </div>
  );
}

export default LeaveApprovals;