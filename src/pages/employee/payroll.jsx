import { useState, useEffect } from "react";
import api from "../../services/api";
import { useAuth } from "../../context/AuthContext";

function Payroll() {
  const { user } = useAuth();
  const [salary, setSalary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showPayslip, setShowPayslip] = useState(false);

  const loadSalary = async () => {
    try {
      setLoading(true);
      const data = await api.getSalary();
      setSalary(data);
    } catch (err) {
      console.error("Failed to load salary:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSalary();
  }, [user]);

  const baseSalary = salary?.baseSalary || 65000;
  const allowances = salary?.allowances || 7500;
  const deductions = salary?.deductions || 3000;
  const netSalary = salary?.netSalary || (baseSalary + allowances - deductions);
  const hra = salary?.hra || Math.round(allowances * 0.5);
  const travel = salary?.travel || Math.round(allowances * 0.25);
  const other = salary?.other || Math.round(allowances * 0.25);

  return (
    <div className="payroll-page">
      <div className="page-header">
        <div>
          <p className="page-category">Employee Workspace / Payroll</p>
          <h1>My Payroll & Compensation</h1>
          <span>View monthly earnings breakdown, tax deductions, and downloadable payslips.</span>
        </div>

        <button className="primary-button" onClick={() => setShowPayslip(!showPayslip)}>
          {showPayslip ? "Hide Payslip" : "📄 View Digital Payslip"}
        </button>
      </div>

      <div className="stats-grid">
        <div className="dashboard-card stat-card">
          <div className="stat-icon">₹</div>
          <div>
            <p>Monthly Net Pay</p>
            <h3 className="success-text">₹{netSalary.toLocaleString()}</h3>
            <span>Current Take-Home</span>
          </div>
        </div>

        <div className="dashboard-card stat-card">
          <div className="stat-icon">₹</div>
          <div>
            <p>Base Salary</p>
            <h3>₹{baseSalary.toLocaleString()}</h3>
            <span>Monthly Component</span>
          </div>
        </div>

        <div className="dashboard-card stat-card">
          <div className="stat-icon">₹</div>
          <div>
            <p>Total Allowances</p>
            <h3>₹{allowances.toLocaleString()}</h3>
            <span>HRA + Travel + Special</span>
          </div>
        </div>

        <div className="dashboard-card stat-card">
          <div className="stat-icon">₹</div>
          <div>
            <p>Next Disbursement</p>
            <h3>Aug 31, 2026</h3>
            <span>Auto-Deposit</span>
          </div>
        </div>
      </div>

      {showPayslip && (
        <div className="dashboard-card payslip-card">
          <div className="payslip-header">
            <div>
              <h2>Dayflow HRMS • Digital Payslip</h2>
              <p>For Period: August 2026 • Employee: {user?.firstName} {user?.lastName} ({user?.employeeId})</p>
            </div>
            <button className="secondary-button" onClick={() => window.print()}>
              🖨️ Print / Download PDF
            </button>
          </div>

          <div className="payslip-grid">
            <div className="payslip-column">
              <h3>Earnings</h3>
              <div className="payslip-row">
                <span>Basic Salary</span>
                <strong>₹{baseSalary.toLocaleString()}</strong>
              </div>
              <div className="payslip-row">
                <span>House Rent Allowance (HRA)</span>
                <strong>₹{hra.toLocaleString()}</strong>
              </div>
              <div className="payslip-row">
                <span>Travel Allowance</span>
                <strong>₹{travel.toLocaleString()}</strong>
              </div>
              <div className="payslip-row">
                <span>Special Allowance</span>
                <strong>₹{other.toLocaleString()}</strong>
              </div>
              <div className="payslip-row total">
                <span>Gross Earnings</span>
                <strong>₹{(baseSalary + allowances).toLocaleString()}</strong>
              </div>
            </div>

            <div className="payslip-column">
              <h3>Deductions</h3>
              <div className="payslip-row">
                <span>Provident Fund (PF)</span>
                <strong>₹{Math.round(deductions * 0.6).toLocaleString()}</strong>
              </div>
              <div className="payslip-row">
                <span>Professional Tax</span>
                <strong>₹{Math.round(deductions * 0.4).toLocaleString()}</strong>
              </div>
              <div className="payslip-row total">
                <span>Total Deductions</span>
                <strong>₹{deductions.toLocaleString()}</strong>
              </div>
            </div>
          </div>

          <div className="payslip-net-summary">
            <span>Net Disbursed Take-Home Pay:</span>
            <strong>₹{netSalary.toLocaleString()}</strong>
          </div>
        </div>
      )}

      <div className="dashboard-card">
        <div className="card-header">
          <div>
            <h2>Current Salary Structure Breakdown</h2>
            <p>Active compensation components configured in HRMS</p>
          </div>
        </div>

        <div className="salary-table">
          <div className="salary-row">
            <span>Basic Monthly Pay</span>
            <strong>₹{baseSalary.toLocaleString()}</strong>
          </div>

          <div className="salary-row">
            <span>House Rent Allowance (HRA)</span>
            <strong>₹{hra.toLocaleString()}</strong>
          </div>

          <div className="salary-row">
            <span>Travel Allowance</span>
            <strong>₹{travel.toLocaleString()}</strong>
          </div>

          <div className="salary-row">
            <span>Other Allowances</span>
            <strong>₹{other.toLocaleString()}</strong>
          </div>

          <div className="salary-row">
            <span>Statutory Deductions (PF / Tax)</span>
            <strong className="error-text">- ₹{deductions.toLocaleString()}</strong>
          </div>

          <div className="salary-row total">
            <span>Net Monthly Take-Home</span>
            <strong className="success-text">₹{netSalary.toLocaleString()}</strong>
          </div>
        </div>
      </div>

      <div className="dashboard-card">
        <div className="card-header">
          <div>
            <h2>Disbursement History</h2>
            <p>Historical monthly salary records</p>
          </div>
        </div>

        <div className="payroll-table">
          <div className="payroll-table-header">
            <span>Month</span>
            <span>Gross Earnings</span>
            <span>Deductions</span>
            <span>Net Pay</span>
            <span>Status</span>
          </div>

          <div className="payroll-table-row">
            <span>August 2026</span>
            <span>₹{(baseSalary + allowances).toLocaleString()}</span>
            <span>₹{deductions.toLocaleString()}</span>
            <strong>₹{netSalary.toLocaleString()}</strong>
            <span className="status-badge pending">Scheduled</span>
          </div>

          <div className="payroll-table-row">
            <span>July 2026</span>
            <span>₹{(baseSalary + allowances).toLocaleString()}</span>
            <span>₹{deductions.toLocaleString()}</span>
            <strong>₹{netSalary.toLocaleString()}</strong>
            <span className="status-badge approved">Paid</span>
          </div>

          <div className="payroll-table-row">
            <span>June 2026</span>
            <span>₹{(baseSalary + allowances).toLocaleString()}</span>
            <span>₹{deductions.toLocaleString()}</span>
            <strong>₹{netSalary.toLocaleString()}</strong>
            <span className="status-badge approved">Paid</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Payroll;