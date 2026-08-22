function Payroll() {
  return (
    <div className="payroll-page">
      <div className="page-header">
        <div>
          <p>Payroll</p>
          <h1>My Payroll</h1>
          <span>View your salary and payroll information.</span>
        </div>
      </div>

      <div className="stats-grid">
        <div className="dashboard-card stat-card">
          <div className="stat-icon">₹</div>
          <div>
            <p>Monthly Salary</p>
            <h3>₹45,000</h3>
            <span>Current</span>
          </div>
        </div>


        <div className="dashboard-card stat-card">
          <div className="stat-icon">₹</div>
          <div>
            <p>Basic Salary</p>
            <h3>₹35,000</h3>
            <span>Monthly</span>
          </div>
        </div>

        <div className="dashboard-card stat-card">
          <div className="stat-icon">₹</div>
          <div>
            <p>Allowances</p>
            <h3>₹10,000</h3>
            <span>Monthly</span>
          </div>
        </div>

        <div className="dashboard-card stat-card">
          <div className="stat-icon">₹</div>
          <div>
            <p>Next Payroll</p>
            <h3>Aug 31</h3>
            <span>Upcoming</span>
          </div>
        </div>
      </div>

      <div className="dashboard-card">
        <div className="card-header">
          <div>
            <h2>Current Salary Structure</h2>
            <p>Your current salary breakdown.</p>
          </div>
        </div>

        <div className="salary-table">
          <div className="salary-row">
            <span>Basic Salary</span>
            <strong>₹35,000</strong>
          </div>

          <div className="salary-row">
            <span>House Rent Allowance</span>
            <strong>₹5,000</strong>
          </div>

          <div className="salary-row">
            <span>Travel Allowance</span>
            <strong>₹2,500</strong>
          </div>

          <div className="salary-row">
            <span>Other Allowances</span>
            <strong>₹2,500</strong>
          </div>

          <div className="salary-row total">
            <span>Gross Salary</span>
            <strong>₹45,000</strong>
          </div>
        </div>
      </div>

      <div className="dashboard-card">
        <div className="card-header">
          <div>
            <h2>Payroll History</h2>
            <p>Your previous salary records.</p>
          </div>
        </div>


        <div className="payroll-table">
          <div className="payroll-table-header">
            <span>Month</span>
            <span>Basic Salary</span>
            <span>Allowances</span>
            <span>Gross Salary</span>
            <span>Status</span>
          </div>

          <div className="payroll-table-row">
            <span>August 2026</span>
            <span>₹35,000</span>
            <span>₹10,000</span>
            <span>₹45,000</span>
            <span className="status-badge pending">
              Upcoming
            </span>
          </div>

          <div className="payroll-table-row">
            <span>July 2026</span>
            <span>₹35,000</span>
            <span>₹10,000</span>
            <span>₹45,000</span>
            <span className="status-badge approved">
              Paid
            </span>
          </div>

          <div className="payroll-table-row">
            <span>June 2026</span>
            <span>₹35,000</span>
            <span>₹10,000</span>
            <span>₹45,000</span>
            <span className="status-badge approved">
              Paid
            </span>
          </div>
        </div>
      </div>

      <div className="dashboard-card">
        <div className="card-header">
          <div>
            <h2>Latest Payslip</h2>
            <p>July 2026 salary slip.</p>
          </div>
          <button className="secondary-button">
            View Payslip
          </button>
        </div>
      </div>

      <div className="dashboard-card">
        <h2>Payroll Information</h2>
        <p>
          Payroll information is read-only for employees.
          Contact your HR/Admin team if you believe any salary
          information is incorrect.
        </p>
      </div>
    </div>
  );
}
export default Payroll;