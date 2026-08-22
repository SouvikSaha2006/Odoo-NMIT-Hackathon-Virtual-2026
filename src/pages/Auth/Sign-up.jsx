import { Link } from "react-router-dom";
function SignUp() {
  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">
          <div className="auth-logo-mark">Icon</div>
          <h1>Dayflow</h1>
        </div>

        <div className="auth-heading">
          <h2>Create your account</h2>
          <p>
            Register to join DailyFlow
          </p>
        </div>

        <form className="auth-form">
          <div className="form-group">
            <label>Employee ID</label>
            <input
              type="text"
              placeholder="Enter your employee ID"
            />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter your email"
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Create a password"
            />
          </div>

          <div className="form-group">
            <label>Role</label>
            <select>
              <option value="">Select your role</option>
              <option value="employee">Employee</option>
              <option value="admin">Admin / HR</option>
            </select>
          </div>

          <button
            type="button"
            className="auth-button">
            Create Account
          </button>
        </form>

        <div className="auth-footer">
          <span>Already have an account?</span>
          <Link to="/signin" className="auth-link">
          Sign in
          </Link>
        </div>
      </div>
    </div>
  );
}
export default SignUp;