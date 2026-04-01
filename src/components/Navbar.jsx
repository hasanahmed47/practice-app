import "./Navbar.css";

export default function Navbar({ user, onLogout, solved, total }) {
  const pct = Math.round((solved / total) * 100);
  return (
    <nav className="navbar">
      <div className="nav-inner">
        <div className="nav-logo">
          <span className="logo-icon">{"<JS/>"}</span>
          <span className="logo-text">Practice</span>
        </div>

        <div className="nav-center">
          <div className="progress-bar-wrap">
            <div className="progress-bar-track">
              <div className="progress-bar-fill" style={{ width: `${pct}%` }} />
            </div>
            <span className="progress-label">{solved}/{total} solved</span>
          </div>
        </div>

        <div className="nav-right">
          <div className="nav-user">
            <div className="avatar">{user.name?.[0]?.toUpperCase()}</div>
            <div className="user-info">
              <span className="user-name">{user.name}</span>
              <span className="user-email">{user.email}</span>
            </div>
          </div>
          <button className="btn btn-ghost logout-btn" onClick={onLogout}>
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}
