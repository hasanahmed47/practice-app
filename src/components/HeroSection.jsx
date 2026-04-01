import "./HeroSection.css";

export default function HeroSection({ user, solved, total }) {
  const pct = Math.round((solved / total) * 100);
  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return "Good morning";
    if (h < 17) return "Good afternoon";
    return "Good evening";
  };

  return (
    <section className="hero">
      <div className="hero-text fade-up">
        <p className="hero-greeting">{greeting()}, <strong>{user.name.split(" ")[0]}</strong> 👋</p>
        <h1 className="hero-title">
          Your JS<br />
          <span className="gradient-text">Practice Hub</span>
        </h1>
        <p className="hero-sub">
          9 handpicked JavaScript challenges — tackle them all for practice in HSN platform.
        </p>
      </div>

      <div className="hero-stats fade-up-delay-2">
        <div className="hstat hstat-main">
          <div className="hstat-circle">
            <svg viewBox="0 0 120 120">
              <circle cx="60" cy="60" r="50" fill="none" stroke="rgba(124,106,255,0.15)" strokeWidth="8" />
              <circle
                cx="60" cy="60" r="50"
                fill="none"
                stroke="url(#grad)"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 50}`}
                strokeDashoffset={`${2 * Math.PI * 50 * (1 - pct / 100)}`}
                transform="rotate(-90 60 60)"
                style={{ transition: "stroke-dashoffset 1s ease" }}
              />
              <defs>
                <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#7c6aff" />
                  <stop offset="100%" stopColor="#6affd4" />
                </linearGradient>
              </defs>
            </svg>
            <div className="hstat-pct">{pct}%</div>
          </div>
          <div className="hstat-info">
            <span className="hstat-num">{solved}/{total}</span>
            <span className="hstat-label">Completed</span>
          </div>
        </div>

        <div className="hero-badges">
          <div className="hbadge">
            <span className="hbadge-icon">⚡</span>
            <span className="hbadge-text">Live Output</span>
          </div>
          <div className="hbadge">
            <span className="hbadge-icon">🧠</span>
            <span className="hbadge-text">Interactive</span>
          </div>
          <div className="hbadge">
            <span className="hbadge-icon">🚀</span>
            <span className="hbadge-text">React Project</span>
          </div>
        </div>
      </div>
    </section>
  );
}
