import { useState, useEffect } from "react";
import api from "../../services/api";
import { useAuth } from "../../context/AuthContext";

function Profile() {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const [formData, setFormData] = useState({
    phone: "",
    address: "",
  });

  const loadProfile = async () => {
    try {
      setLoading(true);
      const data = await api.getProfile();
      setProfile(data);
      setFormData({
        phone: data.phone || "",
        address: data.address || "",
      });
    } catch (err) {
      console.error("Failed to load profile:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProfile();
  }, [user]);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage("");
    try {
      const updated = await api.updateProfile(formData);
      setProfile({ ...profile, ...updated });
      setMessage("✅ Profile contact details updated successfully!");
      setEditing(false);
    } catch (err) {
      setMessage(`❌ ${err.message || "Failed to update profile"}`);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="profile-page">
      <div className="page-header">
        <div>
          <p className="page-category">Employee Workspace / Profile</p>
          <h1>My Profile</h1>
          <span>View and update your personal contact and organizational details.</span>
        </div>

        <button className="primary-button" onClick={() => setEditing(!editing)}>
          {editing ? "Close Editor" : "Edit Profile"}
        </button>
      </div>

      {message && <div className="alert-banner">{message}</div>}

      {editing && (
        <div className="dashboard-card edit-card">
          <div className="card-header">
            <h2>Edit Contact Details</h2>
            <p>Update your phone number and residential address</p>
          </div>

          <form onSubmit={handleSave} className="profile-edit-form">
            <div className="form-row">
              <div className="form-group">
                <label>Phone Number</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+91 98765 43210"
                  required
                />
              </div>

              <div className="form-group">
                <label>Address</label>
                <input
                  type="text"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  placeholder="City, State"
                  required
                />
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="primary-button" disabled={saving}>
                {saving ? "Saving Changes..." : "Save Contact Info"}
              </button>
              <button type="button" className="secondary-button" onClick={() => setEditing(false)}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="profile-section">
        <div className="section-title">
          <h2>Personal Information</h2>
          <p>Your primary identity details</p>
        </div>

        <div className="profile-grid">
          <div className="profile-field">
            <label>Employee ID</label>
            <strong>{profile?.user?.employeeId || user?.employeeId || "EMP-101"}</strong>
          </div>

          <div className="profile-field">
            <label>Full Name</label>
            <strong>{profile?.firstName || user?.firstName} {profile?.lastName || user?.lastName}</strong>
          </div>

          <div className="profile-field">
            <label>Email Address</label>
            <strong>{profile?.user?.email || user?.email}</strong>
          </div>

          <div className="profile-field">
            <label>Phone</label>
            <strong>{profile?.phone || "Not set"}</strong>
          </div>

          <div className="profile-field">
            <label>Address</label>
            <strong>{profile?.address || "Bengaluru, Karnataka"}</strong>
          </div>

          <div className="profile-field">
            <label>Account Role</label>
            <strong className="badge-role">{profile?.user?.role || user?.role || "EMPLOYEE"}</strong>
          </div>
        </div>
      </div>

      <div className="profile-section">
        <div className="section-title">
          <h2>Job & Organizational Details</h2>
          <p>Your department and organizational assignment</p>
        </div>

        <div className="profile-grid">
          <div className="profile-field">
            <label>Department</label>
            <strong>{profile?.department || "Engineering"}</strong>
          </div>

          <div className="profile-field">
            <label>Job Position</label>
            <strong>{profile?.jobTitle || "Staff"}</strong>
          </div>

          <div className="profile-field">
            <label>Reporting Manager</label>
            <strong>Souvik Saha (Head of HR)</strong>
          </div>

          <div className="profile-field">
            <label>Employment Type</label>
            <strong>Full Time • Permanent</strong>
          </div>

          <div className="profile-field">
            <label>Work Location</label>
            <strong>Bengaluru HQ (Hybrid)</strong>
          </div>

          <div className="profile-field">
            <label>Joining Date</label>
            <strong>{profile?.joinedDate ? new Date(profile.joinedDate).toLocaleDateString() : "Aug 2026"}</strong>
          </div>
        </div>
      </div>

      <div className="profile-section">
        <div className="section-title">
          <h2>Salary & Compensation Structure</h2>
          <p>Configured salary breakdown</p>
        </div>

        <div className="profile-grid">
          <div className="profile-field">
            <label>Base Salary</label>
            <strong>₹{(profile?.baseSalary || 65000).toLocaleString()}</strong>
          </div>

          <div className="profile-field">
            <label>Monthly Allowances</label>
            <strong>₹{(profile?.allowances || 7500).toLocaleString()}</strong>
          </div>

          <div className="profile-field">
            <label>Statutory Deductions</label>
            <strong>₹{(profile?.deductions || 3000).toLocaleString()}</strong>
          </div>

          <div className="profile-field">
            <label>Calculated Net Pay</label>
            <strong className="success-text">
              ₹{((profile?.baseSalary || 65000) + (profile?.allowances || 7500) - (profile?.deductions || 3000)).toLocaleString()} / mo
            </strong>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;