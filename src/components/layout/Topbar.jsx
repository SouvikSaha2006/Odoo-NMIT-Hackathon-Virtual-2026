function Topbar() {
  return (
    <header className="topbar">
      <div className="search-box">
        <span className="search-icon">⌕</span>

        <input
          type="text"
          placeholder="Search anything..."
        />
      </div>

      <div className="topbar-right">
        <button className="icon-button">
          <span>♢</span>
          <span className="notification-dot"></span>
        </button>

        <div className="user-menu">
          <div className="avatar">
            S
          </div>

          <div className="user-info">
            <strong>Shriya</strong>
            <span>Employee</span>
          </div>
          <span className="chevron">⌄</span>
        </div>
      </div>
    </header>
  );
}
export default Topbar;