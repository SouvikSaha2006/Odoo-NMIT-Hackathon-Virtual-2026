import { useState, useEffect } from "react";
import api from "../../services/api";

function BurnoutRadar() {
  const [reports, setReports] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [diagnosticLoading, setDiagnosticLoading] = useState(null);
  const [message, setMessage] = useState("");

  const loadData = async () => {
    try {
      setLoading(true);
      const [burnoutData, empList] = await Promise.all([
        api.getBurnoutDashboard(),
        api.getEmployees(),
      ]);
      setReports(burnoutData);
      setEmployees(empList.filter(e => e.role === 'EMPLOYEE'));
    } catch (err) {
      console.error("Failed to load burnout dashboard:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleRunDiagnostic = async (userId, employeeName) => {
    setDiagnosticLoading(userId);
    setMessage("");
    try {
      const res = await api.runBurnoutDiagnostic(userId);
      setMessage(`✨ Live AI Burnout Diagnostic completed for ${employeeName}! Risk Level: ${res.analysis.burnoutRiskLevel} (Score: ${res.analysis.burnoutScore})`);
      await loadData();
    } catch (err) {
      setMessage(`❌ ${err.message || "Failed to run burnout diagnostic"}`);
    } finally {
      setDiagnosticLoading(null);
    }
  };

  const highRiskCount = reports.filter(r => r.burnoutRiskLevel === "High").length;
  const mediumRiskCount = reports.filter(r => r.burnoutRiskLevel === "Medium").length;
  const lowRiskCount = reports.filter(r => r.burnoutRiskLevel === "Low").length;

  return (
    <div className="burnout-radar-page">
      <div className="page-header">
        <div>
          <p className="page-category">HR Management & Workforce Intelligence</p>
          <h1>AI Workforce Burnout & Wellness Radar</h1>
          <span>Continuous attendance anomaly analysis, sustained overtime detection, and predictive burnout intervention.</span>
        </div>

        <button className="secondary-button" onClick={loadData} disabled={loading}>
          {loading ? "Refreshing..." : "↻ Refresh Radar"}
        </button>
      </div>

      {message && <div className="alert-banner">{message}</div>}

      <div className="stats-grid">
        <div className="dashboard-card stat-card alert-stat-card">
          <div className="stat-icon">🔥</div>
          <div>
            <p>Critical Burnout Risk</p>
            <h3 className="error-text">{highRiskCount}</h3>
            <span>Immediate Rest Required</span>
          </div>
        </div>

        <div className="dashboard-card stat-card">
          <div className="stat-icon">⚠️</div>
          <div>
            <p>Moderate Fatigue</p>
            <h3>{mediumRiskCount}</h3>
            <span>Monitor Workload</span>
          </div>
        </div>

        <div className="dashboard-card stat-card">
          <div className="stat-icon">✓</div>
          <div>
            <p>Optimal / Healthy</p>
            <h3>{lowRiskCount}</h3>
            <span>Within Standard 8h Bounds</span>
          </div>
        </div>

        <div className="dashboard-card stat-card">
          <div className="stat-icon">🧠</div>
          <div>
            <p>Predictive Model</p>
            <h3>Gemini 2.5</h3>
            <span>Multimodal Reasoning</span>
          </div>
        </div>
      </div>

      {/* Interactive Employee Diagnostic Bar */}
      <div className="dashboard-card diagnostic-bar-card">
        <div className="card-header">
          <div>
            <h2>Run Real-Time AI Burnout Diagnostic</h2>
            <p>Select any employee to analyze their latest attendance shifts and evaluate burnout risk</p>
          </div>
        </div>

        <div className="diagnostic-employee-buttons">
          {employees.map((emp) => (
            <button
              key={emp.id}
              className="diagnostic-btn"
              onClick={() => handleRunDiagnostic(emp.id, `${emp.profile?.firstName} ${emp.profile?.lastName}`)}
              disabled={diagnosticLoading !== null}
            >
              <div className="diagnostic-btn-avatar">
                {emp.profile?.firstName ? emp.profile.firstName[0] : emp.employeeId[0]}
              </div>
              <div className="diagnostic-btn-text">
                <strong>{emp.profile?.firstName} {emp.profile?.lastName}</strong>
                <span>{emp.employeeId} • {emp.profile?.jobTitle}</span>
              </div>
              {diagnosticLoading === emp.id ? (
                <span className="eval-tag">Analyzing...</span>
              ) : (
                <span className="eval-tag run">Run AI Scan ⚡</span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Burnout Reports Grid */}
      <div className="dashboard-card">
        <div className="card-header">
          <div>
            <h2>Workforce Wellness & Burnout Assessments</h2>
            <p>Detailed anomaly logs, fatigue scores, and recommended HR actions</p>
          </div>
        </div>

        {loading ? (
          <p className="loading-text">Loading burnout assessments...</p>
        ) : reports.length > 0 ? (
          <div className="burnout-cards-container">
            {reports.map((report) => {
              const anomalies = report.anomaliesJson ? JSON.parse(report.anomaliesJson) : [];
              const isHigh = report.burnoutRiskLevel === "High";

              return (
                <div key={report.id} className={`burnout-detail-card ${isHigh ? "high-risk-border" : ""}`}>
                  <div className="burnout-top-row">
                    <div className="employee-info-block">
                      <div className="avatar-large" style={{ background: isHigh ? "#ef4444" : "#6366f1" }}>
                        {report.user?.profile?.firstName ? report.user.profile.firstName[0] : "E"}
                      </div>
                      <div>
                        <h3>{report.user?.profile?.firstName} {report.user?.profile?.lastName}</h3>
                        <p>{report.user?.employeeId} • {report.user?.profile?.jobTitle} ({report.user?.profile?.department})</p>
                      </div>
                    </div>

                    <div className="burnout-score-box">
                      <div className="score-label">Burnout Risk Score</div>
                      <div className={`score-value ${report.burnoutRiskLevel.toLowerCase()}`}>
                        {(report.burnoutScore * 100).toFixed(0)}% ({report.burnoutRiskLevel} Risk)
                      </div>
                    </div>
                  </div>

                  <div className="burnout-metrics-row">
                    <div className="metric-box">
                      <span className="metric-title">Average Daily Shift</span>
                      <strong className={report.averageDailyHours > 9.5 ? "error-text" : ""}>
                        {report.averageDailyHours} hrs / day
                      </strong>
                    </div>

                    <div className="metric-box">
                      <span className="metric-title">Total Overtime Hours</span>
                      <strong className={report.totalOvertimeHours > 10 ? "error-text" : ""}>
                        +{report.totalOvertimeHours} hrs
                      </strong>
                    </div>

                    <div className="metric-box">
                      <span className="metric-title">Last Evaluated</span>
                      <strong>{new Date(report.createdAt).toLocaleDateString()}</strong>
                    </div>
                  </div>

                  {anomalies.length > 0 && (
                    <div className="anomalies-section">
                      <h4>⚠️ Detected Overtime & Fatigue Anomalies ({anomalies.length})</h4>
                      <ul className="anomalies-list">
                        {anomalies.map((anom, idx) => (
                          <li key={idx}>
                            <strong>{anom.date || 'Recent'}:</strong> {anom.detail || anom.description}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="hr-recommendation-box">
                    <div className="rec-header">
                      <span>💡 Gemini AI Actionable HR Recommendation:</span>
                    </div>
                    <p>{report.hrRecommendation}</p>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="empty-state-text">No burnout reports available yet. Run a diagnostic scan above.</p>
        )}
      </div>
    </div>
  );
}

export default BurnoutRadar;
