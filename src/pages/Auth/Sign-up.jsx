import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { apiRequest } from "../../api";

function SignUp() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    employeeId: "",
    email: "",
    password: "",
    role: "EMPLOYEE",
    firstName: "",
    lastName: "",
    jobTitle: "",
    department: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    setError("");
    setSuccess("");

    try {
      setLoading(true);

      await apiRequest("/auth/signup", {
        method: "POST",
        body: JSON.stringify(form),
      });

      setSuccess("Account created successfully. Redirecting...");

      setTimeout(() => {
        navigate("/signin");
      }, 1000);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">

        <div className="auth-logo">
          <div className="auth-logo-mark">D</div>
          <h1>Dayflow</h1>
        </div>

        <div className="auth-heading">
          <h2>Create your account</h2>
          <p>Join Dayflow Human Resource Management</p>
        </div>

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        {success && (
          <div className="success-message">
            {success}
          </div>
        )}

        <form
          className="auth-form"
          onSubmit={handleSubmit}
        >

          <div className="form-group">
            <label>Employee ID</label>
            <input
              name="employeeId"
              value={form.employeeId}
              onChange={handleChange}
              placeholder="EMP001"
              required
            />
          </div>

          <div className="form-group">
            <label>First Name</label>
            <input
              name="firstName"
              value={form.firstName}
              onChange={handleChange}
              placeholder="First name"
              required
            />
          </div>

          <div className="form-group">
            <label>Last Name</label>
            <input
              name="lastName"
              value={form.lastName}
              onChange={handleChange}
              placeholder="Last name"
              required
            />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="employee@example.com"
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Create a password"
              minLength="6"
              required
            />
          </div>

          <div className="form-group">
            <label>Role</label>

            <select
              name="role"
              value={form.role}
              onChange={handleChange}
            >
              <option value="EMPLOYEE">
                Employee
              </option>

              <option value="HR_ADMIN">
                Admin / HR
              </option>
            </select>
          </div>

          <div className="form-group">
            <label>Job Title</label>
            <input
              name="jobTitle"
              value={form.jobTitle}
              onChange={handleChange}
              placeholder="Software Developer"
            />
          </div>

          <div className="form-group">
            <label>Department</label>
            <input
              name="department"
              value={form.department}
              onChange={handleChange}
              placeholder="Engineering"
            />
          </div>

          <button
            type="submit"
            className="auth-button"
            disabled={loading}
          >
            {loading ? "Creating..." : "Create Account"}
          </button>

        </form>

        <div className="auth-footer">
          <span>Already have an account?</span>

          <Link
            to="/signin"
            className="auth-link"
          >
            Sign in
          </Link>
        </div>

      </div>
    </div>
  );
}

export default SignUp;
