import { useEffect, useState } from "react";
import { apiRequest } from "../../api";

function Leave() {
  const [form, setForm] = useState({
    type: "PAID",
    startDate: "",
    endDate: "",
    reason: "",
  });

  const [leaves, setLeaves] = useState([]);
  const [aiResult, setAiResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function loadLeaves() {
    try {
      const data = await apiRequest("/leaves/my-leaves");
      setLeaves(data);
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    loadLeaves();
  }, []);

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  async function submitLeave(e) {
    e.preventDefault();

    setLoading(true);
    setError("");
    setMessage("");
    setAiResult(null);

    if (form.endDate < form.startDate) {
      setError("End date cannot be before start date.");
      setLoading(false);
      return;
    }

    try {
      const data = await apiRequest("/leaves/apply", {
        method: "POST",
        body: JSON.stringify(form),
      });

      setMessage(data.message || "Leave submitted successfully.");

      setAiResult(data.aiTriage || null);

      setForm({
        type: "PAID",
        startDate: "",
        endDate: "",
        reason: "",
      });

      await loadLeaves();

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="leave-page">

      <div className="page-header">
        <div>
          <p>Leave Management</p>
          <h1>My Leave</h1>
          <span>
            Apply for leave and track your requests.
          </span>
        </div>
      </div>

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      {message && (
        <div className="success-message">
          {message}
        </div>
      )}

      <div className="dashboard-card">

        <div className="card-header">
          <div>
            <h2>Apply for Leave</h2>
            <p>
              AI will analyse your request and assist HR.
            </p>
          </div>
        </div>

        <form
          className="leave-form"
          onSubmit={submitLeave}
        >

          <div className="form-group">

            <label>Leave Type</label>

            <select
              name="type"
              value={form.type}
              onChange={handleChange}
            >
              <option value="PAID">
                Paid Leave
              </option>

              <option value="SICK">
                Sick Leave
              </option>

              <option value="UNPAID">
                Unpaid Leave
              </option>
            </select>

          </div>

          <div className="form-row">

            <div className="form-group">
              <label>Start Date</label>

              <input
                type="date"
                name="startDate"
                value={form.startDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>End Date</label>

              <input
                type="date"
                name="endDate"
                value={form.endDate}
                onChange={handleChange}
                required
              />
            </div>

          </div>

          <div className="form-group">

            <label>Reason</label>

            <textarea
              name="reason"
              value={form.reason}
              onChange={handleChange}
              placeholder="Enter the reason for your leave..."
              rows="4"
              required
            />

          </div>

          <button
            type="submit"
            className="primary-button"
            disabled={loading}
          >
            {loading
              ? "AI Analysing..."
              : "Submit Leave Request"}
          </button>

        </form>
      </div>

      {aiResult && (
        <div className="dashboard-card">

          <div className="card-header">
            <div>
              <h2>AI Leave Analysis</h2>
              <p>
                AI recommendation for HR review
              </p>
            </div>
          </div>

          <div className="profile-grid">

            <div className="profile-field">
              <label>Category</label>
              <strong>
                {aiResult.category || "N/A"}
              </strong>
            </div>

            <div className="profile-field">
              <label>Urgency</label>
              <strong>
                {aiResult.urgency || "N/A"}
              </strong>
            </div>

            <div className="profile-field">
              <label>Recommendation</label>
              <strong>
                {aiResult.recommended_action ||
                  "Review-Manually"}
              </strong>
            </div>

            <div className="profile-field">
              <label>Confidence</label>
              <strong>
                {aiResult.confidence_score != null
                  ? `${Math.round(
                      aiResult.confidence_score * 100
                    )}%`
                  : "N/A"}
              </strong>
            </div>

          </div>

          {aiResult.summary && (
            <p>
              <strong>Summary:</strong>{" "}
              {aiResult.summary}
            </p>
          )}

          {aiResult.suggested_hr_comment && (
            <p>
              <strong>HR Suggestion:</strong>{" "}
              {aiResult.suggested_hr_comment}
            </p>
          )}

        </div>
      )}

      <div className="dashboard-card">

        <div className="card-header">
          <div>
            <h2>Leave History</h2>
            <p>
              Your previous and current requests
            </p>
          </div>
        </div>

        <div className="leave-table">

          <div className="leave-table-header">
            <span>Type</span>
            <span>Date Range</span>
            <span>Reason</span>
            <span>Status</span>
          </div>

          {leaves.length === 0 ? (
            <p>No leave requests yet.</p>
          ) : (
            leaves.map((leave) => (
              <div
                className="leave-table-row"
                key={leave.id}
              >
                <span>{leave.type}</span>

                <span>
                  {leave.startDate} – {leave.endDate}
                </span>

                <span>{leave.reason}</span>

                <span
                  className={`status-badge ${
                    leave.status === "APPROVED"
                      ? "approved"
                      : leave.status === "REJECTED"
                      ? "rejected"
                      : "pending"
                  }`}
                >
                  {leave.status}
                </span>
              </div>
            ))
          )}

        </div>
      </div>

    </div>
  );
}

export default Leave;
