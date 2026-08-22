import { useState, useEffect } from "react";
import api from "../../services/api";
import { useAuth } from "../../context/AuthContext";

function Leave() {
  const { user } = useAuth();
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [filter, setFilter] = useState("all");
  const [aiResult, setAiResult] = useState(null);
  const [message, setMessage] = useState("");

  const [formData, setFormData] = useState({
    type: "SICK",
    startDate: "2026-08-25",
    endDate: "2026-08-26",
    reason: "High fever and severe throat infection. Doctor advised 2 days bed rest.",
  });

  const loadLeaves = async () => {
    try {
      setLoading(true);
      const data = await api.getMyLeaves();
      setLeaves(data);
    } catch (err) {
      console.error("Failed to load leaves:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLeaves();
  }, [user]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage("");
    setAiResult(null);

    try {
      const res = await api.applyLeave(formData);
      setMessage(`🎉 ${res.message || "Leave request submitted successfully!"}`);
      if (res.aiTriage) {
        setAiResult(res.aiTriage);
      }
      await loadLeaves();
    } catch (err) {
      setMessage(`❌ ${err.message || "Failed to submit leave request"}`);
    } finally {
      setSubmitting(false);
    }
  };

  const filteredLeaves = leaves.filter((l) => {
    if (filter === "all") return true;
    return l.status.toLowerCase() === filter;
  });

  return (
    <div className="leave-page">
      <div className="page-header">
        <div>
          <p className="page-category">Employee Workspace / Leave Portal</p>
          <h1>Leave Management & AI Triage</h1>
          <span>Submit leave applications with instant Gemini AI classification & auto-approval triage.</span>
        </div>
      </div>

      {message && <div className="alert-banner success">{message}</div>}

      <div className="stats-grid">
        <div className="dashboard-card stat-card">
          <div className="stat-icon">□</div>
          <div>
            <p>Casual Leave</p>
            <h3>6 Days</h3>
            <span>Available</span>
          </div>
        </div>

        <div className="dashboard-card stat-card">
          <div className="stat-icon">□</div>
          <div>
            <p>Sick Leave</p>
            <h3>4 Days</h3>
            <span>AI Auto-Triage Enabled</span>
          </div>
        </div>

        <div className="dashboard-card stat-card">
          <div className="stat-icon">□</div>
          <div>
            <p>Paid Leave</p>
            <h3>2 Days</h3>
            <span>Available</span>
          </div>
        </div>

        <div className="dashboard-card stat-card">
          <div className="stat-icon">□</div>
          <div>
            <p>Total Balance</p>
            <h3>12 Days</h3>
            <span>Annual Allocation</span>
          </div>
        </div>
      </div>

      <div className="dashboard-card">
        <div className="card-header">
          <div>
            <h2>Apply for Leave</h2>
            <p>Your request will be evaluated in real-time by the Dayflow AI Engine</p>
          </div>
          <span className="badge-ai">⚡ Real-time Gemini AI Triage</span>
        </div>

        <form className="leave-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Leave Type</label>
            <select name="type" value={formData.type} onChange={handleChange} required>
              <option value="SICK">Sick / Medical Leave (High Priority)</option>
              <option value="PAID">Paid Leave / Vacation</option>
              <option value="CASUAL">Casual Leave</option>
              <option value="UNPAID">Unpaid Leave</option>
            </select>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Start Date</label>
              <input
                type="date"
                name="startDate"
                value={formData.startDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>End Date</label>
              <input
                type="date"
                name="endDate"
                value={formData.endDate}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Detailed Reason / Remarks</label>
            <textarea
              name="reason"
              placeholder="Describe your reason in detail. Clear medical reasons or emergencies receive faster AI auto-approval triage..."
              rows="3"
              value={formData.reason}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="primary-button" disabled={submitting}>
            {submitting ? "Evaluating with AI Engine..." : "Submit & Run AI Triage"}
          </button>
        </form>

        {aiResult && (
          <div className="ai-decision-card">
            <div className="ai-decision-header">
              <div className="ai-sparkle">✨</div>
              <div>
                <h3>Gemini AI Triage Assessment</h3>
                <p>{aiResult.summary}</p>
              </div>
              <span className={`ai-badge-recommendation ${aiResult.recommended_action === 'Auto-Approve' ? 'auto-approve' : 'review'}`}>
                {aiResult.recommended_action} ({Math.round(aiResult.confidence_score * 100)}% Confidence)
              </span>
            </div>

            <div className="ai-metrics-grid">
              <div>
                <span>Category:</span>
                <strong>{aiResult.category}</strong>
              </div>
              <div>
                <span>Urgency:</span>
                <strong className={`urgency-${aiResult.urgency?.toLowerCase()}`}>{aiResult.urgency}</strong>
              </div>
              <div>
                <span>Status:</span>
                <strong>{aiResult.recommended_action === 'Auto-Approve' ? 'Auto-Approved 🎉' : 'Queued for HR Review ⏳'}</strong>
              </div>
            </div>

            {aiResult.risk_factors && aiResult.risk_factors.length > 0 && (
              <div className="ai-risk-tags">
                <span>Detected Flags:</span>
                {aiResult.risk_factors.map((risk, idx) => (
                  <span key={idx} className="risk-pill">{risk}</span>
                ))}
              </div>
            )}

            {aiResult.suggested_hr_comment && (
              <div className="ai-suggested-comment">
                <strong>AI Drafted HR Note:</strong> <em>"{aiResult.suggested_hr_comment}"</em>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="dashboard-card">
        <div className="card-header">
          <div>
            <h2>My Leave History</h2>
            <p>Your previous and current leave applications with AI triage logs</p>
          </div>

          <div className="filter-pills">
            {["all", "pending", "approved", "rejected"].map((f) => (
              <button
                key={f}
                className={`pill-btn ${filter === f ? "active" : ""}`}
                onClick={() => setFilter(f)}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <p className="loading-text">Loading leave history...</p>
        ) : filteredLeaves.length > 0 ? (
          <div className="leave-table">
            <div className="leave-table-header">
              <span>Leave Type</span>
              <span>Date Range</span>
              <span>Reason</span>
              <span>AI Urgency & Recommendation</span>
              <span>Status</span>
            </div>

            {filteredLeaves.map((leave) => (
              <div key={leave.id} className="leave-table-row">
                <span className="bold-cell">{leave.type}</span>
                <span>{leave.startDate} to {leave.endDate}</span>
                <span className="reason-cell">{leave.reason}</span>
                <span>
                  {leave.aiRecommendation ? (
                    <div className="ai-mini-badge">
                      <span className={`urgency-dot ${leave.aiUrgency?.toLowerCase()}`}></span>
                      <span>{leave.aiRecommendation} ({leave.aiUrgency || 'Med'})</span>
                    </div>
                  ) : (
                    <span className="muted-text">Standard</span>
                  )}
                </span>
                <span className={`status-badge ${leave.status.toLowerCase()}`}>
                  {leave.status}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="empty-state-text">No leave records matching the filter '{filter}'.</p>
        )}
      </div>
    </div>
  );
}

export default Leave;