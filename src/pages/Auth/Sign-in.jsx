import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth, DEMO_PROFILES } from "../../context/AuthContext";

function SignIn() {
  const navigate = useNavigate();
  const { login, demoLogin, loading } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [demoLoading, setDemoLoading] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const user = await login(email, password);
      if (user.role === 'HR_ADMIN') {
        navigate("/admin/dashboard");
      } else {
        navigate("/dashboard");
      }
    } catch (err) {
      setError(err.message || "Failed to sign in. Please verify your credentials.");
    }
  };

  const handleDemoLogin = async (profile) => {
    setError("");
    setDemoLoading(profile.id);
    try {
      const user = await demoLogin(profile.email);
      if (user.role === 'HR_ADMIN') {
        navigate("/admin/dashboard");
      } else {
        navigate("/dashboard");
      }
    } catch (err) {
      setError(err.message || `Could not sign in as ${profile.name}`);
    } finally {
      setDemoLoading(null);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">
          <div className="auth-logo-mark">D</div>
          <div>
            <h1>Dayflow HRMS</h1>
            <span className="auth-subtitle">Enterprise Human Resources & AI Engine</span>
          </div>
        </div>

        <div className="auth-heading">
          <h2>Welcome to Dayflow</h2>
          <p>Sign in to your employee or administrator workspace</p>
        </div>

        {error && <div className="alert-error">{error}</div>}

        <div className="demo-section">
          <p className="demo-section-title">⚡ 1-Click Live Demo Personas</p>
          <div className="demo-cards-grid">
            {DEMO_PROFILES.map((p) => (
              <button
                key={p.id}
                type="button"
                className="demo-persona-card"
                onClick={() => handleDemoLogin(p)}
                disabled={loading || demoLoading !== null}
              >
                <div className="demo-persona-top">
                  <div className="persona-avatar" style={{ background: p.color }}>{p.avatar}</div>
                  <div className="persona-meta">
                    <strong>{p.name}</strong>
                    <span className="persona-id">{p.id} • {p.roleLabel}</span>
                  </div>
                </div>
                <div className="persona-badge-tag">{p.badge}</div>
                <p className="persona-desc">{p.description}</p>
                {demoLoading === p.id && <span className="demo-spinner">Logging in...</span>}
              </button>
            ))}
          </div>
        </div>

        <div className="auth-divider">
          <span>or sign in with credentials</span>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Work Email or Employee ID</label>
            <input
              type="text"
              placeholder="e.g. shriya@dayflow.com or EMP-101"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="auth-button" disabled={loading || demoLoading !== null}>
            {loading ? "Signing in..." : "Sign In to Workspace"}
          </button>
        </form>

        <div className="auth-footer">
          <span>Need a new organization profile?</span>
          <Link to="/signup" className="auth-link">
            Create Account
          </Link>
        </div>
      </div>
    </div>
  );
}

export default SignIn;