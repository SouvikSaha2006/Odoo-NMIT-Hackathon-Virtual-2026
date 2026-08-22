import { useState, useEffect } from "react";
import api from "../../services/api";

function AdminPayroll() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedUserId, setSelectedUserId] = useState("");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const [salaryForm, setSalaryForm] = useState({
    baseSalary: 50000,
    allowances: 5000,
    deductions: 2000,
  });

  const loadPayrollData = async () => {
    try {
      setLoading(true);
      const data = await api.getEmployees();
      setEmployees(data);
      if (data.length > 0 && !selectedUserId) {
        const first = data[0];
        setSelectedUserId(first.id);
        setSalaryForm({
          baseSalary: first.profile?.baseSalary || 50000,
          allowances: first.profile?.allowances || 5000,
          deductions: first.profile?.deductions || 2000,
        });
      }
    } catch (err) {
      console.error("Failed to load payroll data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPayrollData();
  }, []);

  const handleSelectEmployee = (userId) => {
    setSelectedUserId(userId);
    const emp = employees.find((e) => e.id === userId);
    if (emp && emp.profile) {
      setSalaryForm({
        baseSalary: emp.profile.baseSalary || 50000,
        allowances: emp.profile.allowances || 5000,
        deductions: emp.profile.deductions || 2000,
      });
    }
  };

  const handleSaveSalary = async (e) => {
    e.preventDefault();
    if (!selectedUserId) return;
    setSaving(true);
    setMessage("");
    try {
      await api.updateSalary(selectedUserId, salaryForm);
      setMessage("✅ Salary structure successfully updated in database!");
      await loadPayrollData();
    } catch (err) {
      setMessage(`❌ ${err.message || "Failed to update salary structure"}`);
    } finally {
      setSaving(false);
    }
  };

  const totalPayroll = employees.reduce((sum, e) => {
    const p = e.profile;
    const net = (p?.baseSalary || 50000) + (p?.allowances || 5000) - (p?.deductions || 2000);
    return sum + net;
  }, 0);

  const selectedEmp = employees.find((e) => e.id === selectedUserId);
  const calculatedNet = Number(salaryForm.baseSalary) + Number(salaryForm.allowances) - Number(salaryForm.deductions);

  return (
    <div className="admin-payroll-page">
      <div className="page-header">
        <div>
          <p className="page-category">HR Management / Compensation</p>
          <h1>Payroll & Compensation Management</h1>
          <span>Manage organizational salary structures, allowances, deductions, and monthly disbursements.</span>
        </div>

        <button className="secondary-button" onClick={loadPayrollData} disabled={loading}>
          ↻ Refresh Records
        </button>
      </div>

      {message && <div className="alert-banner success">{message}</div>}

      <div className="stats-grid">
        <div className="dashboard-card stat-card">
          <div className="stat-icon">₹</div>
          <div>
            <p>Total Monthly Payroll</p>
            <h3 className="success-text">₹{totalPayroll.toLocaleString()}</h3>
            <span>Net Disbursed / Month</span>
          </div>
        </div>

        <div className="dashboard-card stat-card">
          <div className="stat-icon">👥</div>
          <div>
            <p>Staff on Payroll</p>
            <h3>{employees.length}</h3>
            <span>Active Employees</span>
          </div>
        </div>

        <div className="dashboard-card stat-card">
          <div className="stat-icon">✓</div>
          <div>
            <p>Status</p>
            <h3>Ready</h3>
            <span className="success-text">All Structures Configured</span>
          </div>
        </div>

        <div className="dashboard-card stat-card">
          <div className="stat-icon">💳</div>
          <div>
            <p>Next Pay Day</p>
            <h3>Aug 31</h3>
            <span>Scheduled Auto-Credit</span>
          </div>
        </div>
      </div>

      {/* Salary Structure Editor Card */}
      <div className="dashboard-card">
        <div className="card-header">
          <div>
            <h2>Edit Staff Salary Structure</h2>
            <p>Adjust base pay, allowances, and statutory deductions for any employee</p>
          </div>
        </div>

        <form onSubmit={handleSaveSalary} className="salary-editor-form">
          <div className="form-row">
            <div className="form-group">
              <label>Select Staff Member</label>
              <select value={selectedUserId} onChange={(e) => handleSelectEmployee(e.target.value)}>
                {employees.map((emp) => (
                  <option key={emp.id} value={emp.id}>
                    {emp.profile?.firstName} {emp.profile?.lastName} ({emp.employeeId}) — {emp.profile?.jobTitle}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Basic Salary (₹)</label>
              <input
                type="number"
                value={salaryForm.baseSalary}
                onChange={(e) => setSalaryForm({ ...salaryForm, baseSalary: Number(e.target.value) })}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Monthly Allowances (₹)</label>
              <input
                type="number"
                value={salaryForm.allowances}
                onChange={(e) => setSalaryForm({ ...salaryForm, allowances: Number(e.target.value) })}
                required
              />
            </div>

            <div className="form-group">
              <label>Deductions (₹)</label>
              <input
                type="number"
                value={salaryForm.deductions}
                onChange={(e) => setSalaryForm({ ...salaryForm, deductions: Number(e.target.value) })}
                required
              />
            </div>

            <div className="form-group">
              <label>Calculated Net Monthly Pay</label>
              <input
                type="text"
                value={`₹ ${calculatedNet.toLocaleString()} / mo`}
                readOnly
                className="bold-input success-text"
              />
            </div>
          </div>

          <div className="form-actions-inline">
            <button type="submit" className="primary-button" disabled={saving}>
              {saving ? "Updating Salary..." : `Save Salary for ${selectedEmp?.profile?.firstName || 'Employee'}`}
            </button>
          </div>
        </form>
      </div>

      {/* Organization Payroll Roster */}
      <div className="dashboard-card">
        <div className="card-header">
          <div>
            <h2>Organization Salary Breakdown</h2>
            <p>Active compensation overview for all staff</p>
          </div>
        </div>

        {loading ? (
          <p className="loading-text">Loading payroll roster...</p>
        ) : employees.length > 0 ? (
          <div className="payroll-table">
            <div className="payroll-table-header">
              <span>Employee</span>
              <span>Department</span>
              <span>Base Salary</span>
              <span>Allowances</span>
              <span>Deductions</span>
              <span>Net Monthly Pay</span>
              <span>Action</span>
            </div>

            {employees.map((emp) => {
              const base = emp.profile?.baseSalary || 50000;
              const allow = emp.profile?.allowances || 5000;
              const ded = emp.profile?.deductions || 2000;
              const net = base + allow - ded;

              return (
                <div key={emp.id} className="payroll-table-row">
                  <div className="employee-name">
                    <div className="employee-avatar">
                      {emp.profile?.firstName ? emp.profile.firstName[0] : "E"}
                    </div>
                    <div>
                      <strong>{emp.profile?.firstName} {emp.profile?.lastName}</strong>
                      <span className="sub-text">{emp.employeeId}</span>
                    </div>
                  </div>

                  <span>{emp.profile?.department || "General"}</span>
                  <span>₹{base.toLocaleString()}</span>
                  <span>₹{allow.toLocaleString()}</span>
                  <span className="error-text">-₹{ded.toLocaleString()}</span>
                  <strong className="success-text">₹{net.toLocaleString()}</strong>

                  <button
                    className="text-button bold"
                    onClick={() => handleSelectEmployee(emp.id)}
                  >
                    Edit Pay ✎
                  </button>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="empty-state-text">No employee payroll records found.</p>
        )}
      </div>
    </div>
  );
}

export default AdminPayroll;