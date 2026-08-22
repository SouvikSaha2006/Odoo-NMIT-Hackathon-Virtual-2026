function Profile() {
  return (
    <div className="profile-page">
      <div className="page-header">
        <div>
          <p>Employee Profile</p>
          <h1>My Profile</h1>
          <span>View and manage your personal information.</span>
        </div>

        <button className="primary-button">
          Edit Profile
        </button>
      </div>

      <div className="profile-section">
        <div className="section-title">
          <h2>Personal Information</h2>
          <p>Your basic personal details</p>
        </div>


        <div className="profile-grid">
          <div className="profile-field">
            <label>Employee ID</label>
            <strong>EMP001</strong>
          </div>

          <div className="profile-field">
            <label>Full Name</label>
            <strong>Shriya</strong>
          </div>

          <div className="profile-field">
            <label>Email</label>
            <strong>shriya@example.com</strong>
          </div>

          <div className="profile-field">
            <label>Phone</label>
            <strong>+91 98765 43210</strong>
          </div>

          <div className="profile-field">
            <label>Date of Birth</label>
            <strong>15 June 2004</strong>
          </div>

          <div className="profile-field">
            <label>Address</label>
            <strong>Bengaluru, Karnataka</strong>
          </div>
        </div>
      </div>

      <div className="profile-section">
        <div className="section-title">
          <h2>Job Information</h2>
          <p>Your employment details</p>
        </div>

        <div className="profile-grid">
          <div className="profile-field">
            <label>Department</label>
            <strong>Technology</strong>
          </div>

          <div className="profile-field">
            <label>Job Position</label>
            <strong>Software Developer</strong>
          </div>

          <div className="profile-field">
            <label>Manager</label>
            <strong>Rahul Sharma</strong>
          </div>

          <div className="profile-field">
            <label>Joining Date</label>
            <strong>10 July 2025</strong>
          </div>

          <div className="profile-field">
            <label>Employment Type</label>
            <strong>Full Time</strong>
          </div>

          <div className="profile-field">
            <label>Work Location</label>
            <strong>Bengaluru</strong>
          </div>
        </div>
      </div>

      <div className="profile-section">
        <div className="section-title">
          <h2>Salary Information</h2>
          <p>Your current salary structure</p>
        </div>

        <div className="profile-grid">
          <div className="profile-field">
            <label>Basic Salary</label>
            <strong>₹35,000</strong>
          </div>

          <div className="profile-field">
            <label>Allowances</label>
            <strong>₹10,000</strong>
          </div>

          <div className="profile-field">
            <label>Gross Salary</label>
            <strong>₹45,000</strong>
          </div>
        </div>
      </div>

      <div className="profile-section">
        <div className="section-title">
          <h2>Documents</h2>
          <p>Your employment documents</p>
        </div>

        <div className="document-list">
          <div className="document-item">
            <div>
              <strong>Identity Proof</strong>
              <span>Uploaded document</span>
            </div>

            <button className="secondary-button">
              View
            </button>
          </div>

          <div className="document-item">
            <div>
              <strong>Offer Letter</strong>
              <span>Uploaded document</span>
            </div>

            <button className="secondary-button">
              View
            </button>
          </div>

          <div className="document-item">
            <div>
              <strong>Employment Agreement</strong>
              <span>Uploaded document</span>
            </div>

            <button className="secondary-button">
              View
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Profile;