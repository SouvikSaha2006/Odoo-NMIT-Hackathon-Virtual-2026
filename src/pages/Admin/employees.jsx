import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";

function Employees() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [deptFilter, setDeptFilter] = useState("all");
  const [showAddModal, setShowAddModal] = useState(false);
  const [creating, setCreating] = useState(false);
  const [message, setMessage] = useState("");

  const [newEmp, setNewEmp] = useState({
    employeeId: "",
    firstName: "",
    lastName: "",
    email: "",
    password: "password123",
    role: "EMPLOYEE",
    department: "Engineering",
    jobTitle: "Software Engineer",
  });

  const loadEmployees = async () => {
    try {
      setLoading(true);
      const data = await api.getEmployees();
      setEmployees(data);
    } catch (err) {
      console.error("Failed to load employees:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  const handleAddEmployee = async (e) => {
    e.preventDefault();
    setCreating(true);
    setMessage("");
    try {
      await api.signup(newEmp);
      setMessage(`✅ Employee ${newEmp.firstName} ${newEmp.lastName} (${newEmp.employeeId}) created successfully!`);
      setShowAddModal(false);
      setNewEmp({
        employeeId: "",
        firstName: "",
        lastName: "",
        email: "",
        password: "password123",
        role: "EMPLOYEE",
        department: "Engineering",
        jobTitle: "Software Engineer",
      });
      await loadEmployees();
    } catch (err) {
      setMessage(`❌ ${err.message || "Failed to add employee"}`);
    } finally {
      setCreating(false);
    }
  };

  const filteredEmployees = employees.filter((emp) => {
    if (deptFilter !== "all" && emp.profile?.department !== deptFilter) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      const name = `${emp.profile?.firstName || ""} ${emp.profile?.lastName || ""}`.toLowerCase();
      const id = (emp.employeeId || "").toLowerCase();
      const email = (emp.email || "").toLowerCase();
      if (!name.includes(q) && !id.includes(q) && !email.includes(q)) return false;
    }
    return true;
  });

  return (
    <div className="employees-page">
      <div className="page-header">
        <div>
          <p className="page-category">HR Management / Staff Directory</p>
          <h1>Employee Directory</h1>
          <span>Manage staff profiles, departmental allocations, and compensation structures.</span>
        </div>

        <button className="primary-button" onClick={() => setShowAddModal(true)}>
          + Add New Employee
        </button>
      </div>

      {message && <div className="alert-banner success">{message}</div>}

      <div className="stats-grid">
        <div className="dashboard-card stat-card">
          <div className="stat-icon">👥</div>
          <div>
            <p>Total Staff</p>
            <h3>{employees.length}</h3>
            <span>Registered Accounts</span>
          </div>
        </div>

        <div className="dashboard-card stat-card">
          <div className="stat-icon">✓</div>
          <div>
            <p>Active Employees</p>
            <h3>{employees.filter(e => e.role === 'EMPLOYEE').length}</h3>
            <span>Active Roles</span>
          </div>
        </div>

        <div className="dashboard-card stat-card">
          <div className="stat-icon">🛡️</div>
          <div>
            <p>HR Administrators</p>
            <h3>{employees.filter(e => e.role === 'HR_ADMIN').length}</h3>
            <span>Admin Privileges</span>
          </div>
        </div>

        <div className="dashboard-card stat-card">
          <div className="stat-icon">🏢</div>
          <div>
            <p>Departments</p>
            <h3>4 Active</h3>
            <span>Engineering, HR, Finance, Mktg</span>
          </div>
        </div>
      </div>

      {showAddModal && (
        <div className="modal-overlay">
          <div className="dashboard-card modal-card">
            <div className="card-header">
              <h2>Add New Staff Member</h2>
              <button className="close-btn" onClick={() => setShowAddModal(false)}>✕</button>
            </div>

            <form onSubmit={handleAddEmployee} className="modal-form">
              <div className="form-row">
                <div className="form-group">
                  <label>Employee ID</label>
                  <input
                    type="text"
                    placeholder="e.g. EMP-105"
                    value={newEmp.employeeId}
                    onChange={(e) => setNewEmp({ ...newEmp, employeeId: e.target.value })}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Role</label>
                  <select
                    value={newEmp.role}
                    onChange={(e) => setNewEmp({ ...newEmp, role: e.target.value })}
                  >
                    <option value="EMPLOYEE">Employee</option>
                    <option value="HR_ADMIN">HR Administrator</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>First Name</label>
                  <input
                    type="text"
                    placeholder="First name"
                    value={newEmp.firstName}
                    onChange={(e) => setNewEmp({ ...newEmp, firstName: e.target.value })}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Last Name</label>
                  <input
                    type="text"
                    placeholder="Last name"
                    value={newEmp.lastName}
                    onChange={(e) => setNewEmp({ ...newEmp, lastName: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Email Address</label>
                  <input
                    type="email"
                    placeholder="name@dayflow.com"
                    value={newEmp.email}
                    onChange={(e) => setNewEmp({ ...newEmp, email: e.target.value })}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Department</label>
                  <select
                    value={newEmp.department}
                    onChange={(e) => setNewEmp({ ...newEmp, department: e.target.value })}
                  >
                    <option value="Engineering">Engineering</option>
                    <option value="Human Resources">Human Resources</option>
                    <option value="Finance">Finance</option>
                    <option value="Marketing">Marketing</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Job Title</label>
                <input
                  type="text"
                  placeholder="e.g. Frontend Engineer"
                  value={newEmp.jobTitle}
                  onChange={(e) => setNewEmp({ ...newEmp, jobTitle: e.target.value })}
                  required
                />
              </div>

              <div className="modal-actions">
                <button type="submit" className="primary-button" disabled={creating}>
                  {creating ? "Adding Staff..." : "Create Employee"}
                </button>
                <button type="button" className="secondary-button" onClick={() => setShowAddModal(false)}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="dashboard-card">
        <div className="card-header">
          <div>
            <h2>Staff Records</h2>
            <p>Active workforce directory</p>
          </div>
        </div>

        <div className="employee-filters">
          <input
            type="text"
            placeholder="Search by name, ID, or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select value={deptFilter} onChange={(e) => setDeptFilter(e.target.value)}>
            <option value="all">All Departments</option>
            <option value="Engineering">Engineering</option>
            <option value="Human Resources">Human Resources</option>
            <option value="Finance">Finance</option>
            <option value="Marketing">Marketing</option>
          </select>
        </div>

        {loading ? (
          <p className="loading-text">Loading employee directory...</p>
        ) : filteredEmployees.length > 0 ? (
          <div className="employee-table">
            <div className="employee-table-header">
              <span>Employee</span>
              <span>Employee ID</span>
              <span>Department</span>
              <span>Role / Position</span>
              <span>Burnout Status</span>
              <span>Action</span>
            </div>

            {filteredEmployees.map((emp) => {
              const latestBurnout = emp.burnoutAnalyses?.[0];

              return (
                <div key={emp.id} className="employee-table-row">
                  <div className="employee-name">
                    <div className="employee-avatar">
                      {emp.profile?.firstName ? emp.profile.firstName[0] : "E"}
                    </div>
                    <div>
                      <strong>{emp.profile?.firstName} {emp.profile?.lastName}</strong>
                      <span className="sub-text">{emp.email}</span>
                    </div>
                  </div>

                  <span className="bold-cell">{emp.employeeId}</span>
                  <span>{emp.profile?.department || "General"}</span>
                  <span>{emp.profile?.jobTitle || "Staff"}</span>

                  <span>
                    {latestBurnout ? (
                      <span className={`status-badge ${latestBurnout.burnoutRiskLevel === 'High' ? 'rejected' : 'approved'}`}>
                        {latestBurnout.burnoutRiskLevel === 'High' ? '🔥 High Risk' : '✓ Normal'}
                      </span>
                    ) : (
                      <span className="status-badge present">Active</span>
                    )}
                  </span>

                  <Link to={`/admin/employees/${emp.id}`} className="text-button bold">
                    Manage →
                  </Link>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="empty-state-text">No employees found matching the filter criteria.</p>
        )}
      </div>
    </div>
  );
}

export default Employees;