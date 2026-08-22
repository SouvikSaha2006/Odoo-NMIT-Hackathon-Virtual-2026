import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../services/api";

function EmployeeDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    jobTitle: "",
    department: "",
    phone: "",
    address: "",
    baseSalary: 50000,
    allowances: 5000,
    deductions: 2000,
    role: "EMPLOYEE",
  });

  const loadEmployee = async () => {
    try {
      setLoading(true);
      const data = await api.getEmployeeDetail(id);
      setEmployee(data);
      setFormData({
        firstName: data.profile?.firstName || "",
        lastName: data.profile?.lastName || "",
        jobTitle: data.profile?.jobTitle || "",
        department: data.profile?.department || "",
        phone: data.profile?.phone || "",
        address: data.profile?.address || "",
        baseSalary: data.profile?.baseSalary || 50000,
        allowances: data.profile?.allowances || 5000,
        deductions: data.profile?.deductions || 2000,
        role: data.role || "EMPLOYEE",
      });
    } catch (err) {
      console.error("Failed to load employee details:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEmployee();
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage("");
    try {
      await api.updateEmployee(id, formData);
      setMessage("✅ Employee details and salary structure updated successfully!");
      await loadEmployee();
    } catch (err) {
      setMessage(`❌ ${err.message || "Failed to update employee"}`);
    } finally {
      setSaving(false);
    }
  };

  const netSalary = Number(formData.baseSalary) + Number(formData.allowances) - Number(formData.deductions);

  if (loading && !employee) {
    return <div className="page-content"><p className="loading-text">Loading employee profile...</p></div>;
  }

  if (!employee) {
    return (
      <div className="page-content">
        <div className="dashboard-card">
          <h2>Employee Not Found</h2>
          <p>The requested staff member could not be loaded.</p>
          <button className="primary-button" onClick={() => navigate("/admin/employees")}>
            ← Back to Directory
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="employee-detail-page">
      <div className="page-header">
        <div>
          <p className="page-category">HR Management / Employees / {employee.employeeId}</p>
          <h1>Employee Profile & Compensation Manager</h1>
          <span>Manage job assignments, permissions, and salary structures.</span>
        </div>

        <div className="page-actions">
          <button className="secondary-button" onClick={() => navigate("/admin/employees")}>
            ← Back
          </button>
          <button className="primary-button" onClick={handleSave} disabled={saving}>
            {saving ? "Saving Changes..." : "Save All Changes"}
          </button>
        </div>
      </div>

      {message && <div className="alert-banner success">{message}</div>}

      <div className="dashboard-card employee-summary">
        <div className="employee-profile-avatar">
          {employee.profile?.firstName ? employee.profile.firstName[0] : "E"}
        </div>
        <div>
          <h2>{employee.profile?.firstName} {employee.profile?.lastName}</h2>
          <p>{employee.employeeId} • {employee.profile?.jobTitle} • {employee.profile?.department} Department</p>
          <span className="email-sub">{employee.email}</span>
        </div>
        <span className="status-badge present">
          {employee.role === 'HR_ADMIN' ? 'HR Admin' : 'Employee'}
        </span>
      </div>

      <form onSubmit={handleSave}>
        <div className="dashboard-card">
          <div className="card-header">
            <div>
              <h2>Personal & Contact Information</h2>
              <p>Basic identification and contact details</p>
            </div>
          </div>

          <div className="profile-grid">
            <div className="form-group">
              <label>Employee ID</label>
              <input type="text" value={employee.employeeId} readOnly />
            </div>

            <div className="form-group">
              <label>First Name</label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Last Name</label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Work Email</label>
              <input type="email" value={employee.email} readOnly />
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+91 98765 43210"
              />
            </div>

            <div className="form-group">
              <label>Address</label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="City, State"
              />
            </div>
          </div>
        </div>

        <div className="dashboard-card">
          <div className="card-header">
            <div>
              <h2>Job Assignment & Organization Role</h2>
              <p>Organizational placement and system privileges</p>
            </div>
          </div>

          <div className="profile-grid">
            <div className="form-group">
              <label>Department</label>
              <select name="department" value={formData.department} onChange={handleChange}>
                <option value="Engineering">Engineering</option>
                <option value="Human Resources">Human Resources</option>
                <option value="Finance">Finance</option>
                <option value="Marketing">Marketing</option>
              </select>
            </div>

            <div className="form-group">
              <label>Job Position</label>
              <input
                type="text"
                name="jobTitle"
                value={formData.jobTitle}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Account Role & Permissions</label>
              <select name="role" value={formData.role} onChange={handleChange}>
                <option value="EMPLOYEE">Employee (Standard Access)</option>
                <option value="HR_ADMIN">HR Administrator (Full Admin Access)</option>
              </select>
            </div>
          </div>
        </div>

        <div className="dashboard-card">
          <div className="card-header">
            <div>
              <h2>Salary & Compensation Structure</h2>
              <p>Manage monthly base salary, allowances, and statutory deductions</p>
            </div>
          </div>

          <div className="profile-grid">
            <div className="form-group">
              <label>Base Salary (₹ / month)</label>
              <input
                type="number"
                name="baseSalary"
                value={formData.baseSalary}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Monthly Allowances (₹)</label>
              <input
                type="number"
                name="allowances"
                value={formData.allowances}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Statutory Deductions (₹)</label>
              <input
                type="number"
                name="deductions"
                value={formData.deductions}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Calculated Net Monthly Pay</label>
              <input
                type="text"
                value={`₹ ${netSalary.toLocaleString()} / mo`}
                readOnly
                className="bold-input success-text"
              />
            </div>
          </div>

          <div className="form-actions-inline">
            <button type="submit" className="primary-button" disabled={saving}>
              {saving ? "Saving Changes..." : "Save Salary & Profile Changes"}
            </button>
          </div>
        </div>
      </form>

      {/* Recent Attendance Shifts */}
      <div className="dashboard-card">
        <div className="card-header">
          <div>
            <h2>Recent Attendance Shifts ({employee.attendances?.length || 0})</h2>
            <p>Logged work hours and check-in/out timestamps</p>
          </div>
        </div>

        {employee.attendances && employee.attendances.length > 0 ? (
          <div className="attendance-table">
            <div className="attendance-table-header">
              <span>Date</span>
              <span>Check-in</span>
              <span>Check-out</span>
              <span>Total Hours</span>
              <span>Status</span>
            </div>

            {employee.attendances.map((att) => (
              <div key={att.id} className="attendance-table-row">
                <span className="bold-cell">{att.date}</span>
                <span>{att.checkIn ? new Date(att.checkIn).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '--'}</span>
                <span>{att.checkOut ? new Date(att.checkOut).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '--'}</span>
                <span className={att.totalHours > 9.5 ? "error-text bold" : ""}>{att.totalHours} hrs</span>
                <span className={`status-badge ${att.status?.toLowerCase()}`}>{att.status}</span>
              </div>
            ))}
          </div>
        ) : (
          <p className="empty-state-text">No attendance records logged for this employee.</p>
        )}
      </div>
    </div>
  );
}

export default EmployeeDetail;