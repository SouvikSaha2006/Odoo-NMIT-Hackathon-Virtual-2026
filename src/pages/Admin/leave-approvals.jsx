import { useState, useEffect } from "react";
import api from "../../services/api";

function LeaveApprovals() {
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [actionLoading, setActionLoading] = useState(null);
  const [message, setMessage] = useState("");
  const [remarksInput, setRemarksInput] = useState({});

  const loadLeaves = async () => {
    try {
      setLoading(true);
      const data = await api.getAdminLeaves();
      setLeaves(data);
    } catch (err) {
      console.error("Failed to load leaves:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLeaves();
  }, []);

  const handleDecision = async (id, status, defaultRemark) => {
    setActionLoading(id);
    setMessage("");
    try {
      const remarks = remarksInput[id] !== undefined ? remarksInput[id] : (defaultRemark || `Decision: ${status} by HR Admin`);
      await api.updateLeaveStatus(id, { status, adminRemarks: remarks });
      setMessage(`✅ Leave request #${id.slice(0, 8)} ${status.toLowerCase()} successfully!`);
      await loadLeaves();
    } catch (err) {
      setMessage(`❌ ${err.message || "Failed to update status"}`);
    } finally {
      setActionLoading(null);
    }
  };

  const filteredLeaves = leaves.filter((leave) => {
    if (statusFilter !== "all" && leave.status.toLowerCase() !== statusFilter.toLowerCase()) return false;
    if (typeFilter !== "all" && leave.type.toUpperCase() !== typeFilter.toUpperCase()) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      const empName = `${leave.user?.profile?.firstName || ""} ${leave.user?.profile?.lastName || ""}`.toLowerCase();
      const empId = (leave.user?.employeeId || "").toLowerCase();
      const reason = (leave.reason || "").toLowerCase();
      if (!empName.includes(q) && !empId.includes(q) && !reason.includes(q)) return false;
    }
    return true;
  });

  const pendingCount = leaves.filter((l) => l.status === "PENDING").length;
  const approvedCount = leaves.filter((l) => l.status === "APPROVED").length;
  const rejectedCount = leaves.filter((l) => l.status === "REJECTED").length;

  return (
    <div className="leave-approvals-page">
      <div className="page-header">
        <div>
          <p className="page-category">HR Management / AI Intelligence</p>
          <h1>AI Leave Approvals Hub</h1>
          <span>Review and confirm leave requests with automated Gemini AI classification and risk triage.</span>
        </div>

        <button className="secondary-button" onClick={loadLeaves} disabled={loading}>
          {loading ? "Refreshing..." : "↻ Refresh List"}
        </button>
      </div>

      {message && <div className="alert-banner success">{message}</div>}

      <div className="stats-grid">
        <div className="dashboard-card stat-card">
          <div className="stat-icon">◷</div>
          <div>
            <p>Pending Review</p>
            <h3>{pendingCount}</h3>
            <span>Needs HR Decision</span>
          </div>
        </div>

        <div className="dashboard-card stat-card">
          <div className="stat-icon">✓</div>
          <div>
            <p>Approved</p>
            <h3>{approvedCount}</h3>
            <span>AI / HR Approved</span>
          </div>
        </div>

        <div className="dashboard-card stat-card">
          <div className="stat-icon">×</div>
          <div>
            <p>Rejected</p>
            <h3>{rejectedCount}</h3>
            <span>Declined Requests</span>
          </div>
        </div>

        <div className="dashboard-card stat-card">
          <div className="stat-icon">✨</div>
          <div>
            <p>AI Triage Enabled</p>
            <h3>100%</h3>
            <span>Real-time Gemini Engine</span>
          </div>
        </div>
      </div>

      <div className="dashboard-card">
        <div className="card-header">
          <div>
            <h2>Leave Application Queue</h2>
            <p>Sorted by AI Urgency and creation date</p>
          </div>
        </div>

        <div className="leave-filters">
          <div className="form-group">
            <label>Status Filter</label>
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              <option value="all">All Statuses</option>
              <option value="pending">Pending ({pendingCount})</option>
              <option value="approved">Approved ({approvedCount})</option>
              <option value="rejected">Rejected ({rejectedCount})</option>
            </select>
          </div>

          <div className="form-group">
            <label>Leave Type</label>
            <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
              <option value="all">All Types</option>
              <option value="SICK">Sick / Medical</option>
              <option value="PAID">Paid Leave</option>
              <option value="CASUAL">Casual</option>
              <option value="UNPAID">Unpaid</option>
            </select>
          </div>

          <div className="form-group search-group">
            <label>Search Employee / Reason</label>
            <input
              type="text"
              placeholder="Search by name, ID, or remarks..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {loading ? (
          <p className="loading-text">Loading leave applications...</p>
        ) : filteredLeaves.length > 0 ? (
          <div className="request-list">
            {filteredLeaves.map((leave) => {
              const risks = leave.aiRiskFactors ? JSON.parse(leave.aiRiskFactors) : [];
              const isPending = leave.status === "PENDING";

              return (
                <div key={leave.id} className={`leave-request-card ${isPending ? "highlight-pending" : ""}`}>
                  <div className="request-header-row">
                    <div className="request-employee">
                      <div className="employee-avatar">
                        {leave.user?.profile?.firstName ? leave.user.profile.firstName[0] : "E"}
                      </div>
                      <div>
                        <strong>{leave.user?.profile?.firstName} {leave.user?.profile?.lastName}</strong>
                        <span>{leave.user?.employeeId} • {leave.user?.profile?.department || "General"}</span>
                      </div>
                    </div>

                    <div className="request-meta-tags">
                      <span className={`status-badge ${leave.status.toLowerCase()}`}>
                        {leave.status}
                      </span>
                      {leave.aiUrgency && (
                        <span className={`urgency-badge ${leave.aiUrgency.toLowerCase()}`}>
                          Urgency: {leave.aiUrgency}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="request-details-grid">
                    <div>
                      <label>Leave Type</label>
                      <strong>{leave.type}</strong>
                    </div>

                    <div>
                      <label>Dates</label>
                      <strong>{leave.startDate} to {leave.endDate}</strong>
                    </div>

                    <div>
                      <label>Applied Date</label>
                      <strong>{new Date(leave.createdAt).toLocaleDateString()}</strong>
                    </div>

                    <div>
                      <label>AI Confidence</label>
                      <strong>{leave.aiConfidenceScore ? `${Math.round(leave.aiConfidenceScore * 100)}%` : "95%"}</strong>
                    </div>
                  </div>

                  <div className="request-reason-box">
                    <label>Employee Remarks:</label>
                    <p>"{leave.reason}"</p>
                  </div>

                  {/* AI Triage Card */}
                  <div className="ai-triage-panel">
                    <div className="ai-triage-top">
                      <span className="ai-sparkle">✨</span>
                      <div className="ai-triage-summary">
                        <strong>AI Summary:</strong> {leave.aiSummary || `Evaluation of ${leave.type} leave request.`}
                      </div>
                      {leave.aiRecommendation && (
                        <span className={`ai-pill ${leave.aiRecommendation === 'Auto-Approve' ? 'ai-auto' : 'ai-review'}`}>
                          Recommendation: {leave.aiRecommendation}
                        </span>
                      )}
                    </div>

                    {risks.length > 0 && (
                      <div className="ai-risk-row">
                        <span>Risk Factors:</span>
                        {risks.map((r, i) => (
                          <span key={i} className="risk-pill">{r}</span>
                        ))}
                      </div>
                    )}

                    {leave.aiSuggestedComment && (
                      <div className="ai-suggested-row">
                        <span>AI Suggested Remark:</span>
                        <em>"{leave.aiSuggestedComment}"</em>
                      </div>
                    )}
                  </div>

                  {leave.adminRemarks && (
                    <div className="existing-remarks">
                      <strong>Admin Recorded Remarks:</strong> {leave.adminRemarks}
                    </div>
                  )}

                  {isPending && (
                    <div className="approval-action-bar">
                      <input
                        type="text"
                        placeholder="Add decision remark or use AI suggestion..."
                        defaultValue={leave.aiSuggestedComment || ""}
                        onChange={(e) => setRemarksInput({ ...remarksInput, [leave.id]: e.target.value })}
                        className="remarks-input"
                      />

                      <div className="action-buttons">
                        <button
                          className="primary-button approve-btn"
                          onClick={() => handleDecision(leave.id, "APPROVED", leave.aiSuggestedComment)}
                          disabled={actionLoading === leave.id}
                        >
                          {actionLoading === leave.id ? "Processing..." : "✓ Approve"}
                        </button>

                        <button
                          className="secondary-button reject-btn"
                          onClick={() => handleDecision(leave.id, "REJECTED", "Leave request rejected by HR Admin.")}
                          disabled={actionLoading === leave.id}
                        >
                          {actionLoading === leave.id ? "Processing..." : "✕ Reject"}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <p className="empty-state-text">No leave requests matching the active filters.</p>
        )}
      </div>
    </div>
  );
}

export default LeaveApprovals;