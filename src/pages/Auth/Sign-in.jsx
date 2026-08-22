import { Link } from "react-router-dom";
function SignIn() {
  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">
          <div className="auth-logo-mark">icon</div>
          <h1>Dayflow</h1>
        </div>

        <div className="auth-heading">
          <h2>Welcome back!!!</h2>
          <p>Sign in to continue to the next page</p>
        </div>

        <form className="auth-form">
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter your email"/>
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
            />
          </div>

          <div className="forgot-password">
            <button type="button">
              Forgot password?
            </button>
          </div>

          <button type="button" className="auth-button">
            Sign In
          </button>
        </form>

        <div className="auth-footer">
          <span>Don't have an account?</span>
          <Link to="/signup" className="auth-link">
          Create account
          </Link>
        </div>
      </div>
    </div>
  );
}
export default SignIn;