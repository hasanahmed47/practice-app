import { useState } from "react";
import "./AuthPage.css";

const USERS_KEY = "js_practice_users";

function getUsers() {
  return JSON.parse(localStorage.getItem(USERS_KEY) || "{}");
}
function saveUser(email, data) {
  const users = getUsers();
  users[email] = data;
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export default function AuthPage({ onLogin }) {
  const [mode, setMode] = useState("login"); // login | signup
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const users = getUsers();
    if (mode === "signup") {
      if (!form.name || !form.email || !form.password) {
        setError("All fields are required.");
        return;
      }
      if (form.password.length < 6) {
        setError("Password must be at least 6 characters.");
        return;
      }
      if (users[form.email]) {
        setError("Email already registered. Please login.");
        return;
      }
      saveUser(form.email, { name: form.name, email: form.email, password: form.password });
      setSuccess("Account created! Logging you in...");
      setTimeout(() => onLogin({ name: form.name, email: form.email }), 800);
    } else {
      if (!form.email || !form.password) {
        setError("Email and password required.");
        return;
      }
      const user = users[form.email];
      if (!user || user.password !== form.password) {
        setError("Invalid credentials.");
        return;
      }
      onLogin({ name: user.name, email: user.email });
    }
  };

  return (
    <div className="auth-page">
      {/* Animated background */}
      <div className="auth-bg">
        <div className="orb orb1" />
        <div className="orb orb2" />
        <div className="orb orb3" />
        <div className="grid-overlay" />
      </div>

      <div className="auth-container fade-up">
        {/* Left panel - branding */}
        <div className="auth-brand">
          <div className="brand-badge fade-up-delay-1">
            <span className="tag tag-purple">HSN PRACTICE PLATFORM</span>
          </div>
          <h1 className="brand-title fade-up-delay-2">
            Master<br />
            <span className="gradient-text">JavaScript</span><br />
            One Question<br />at a Time.
          </h1>
          <p className="brand-sub fade-up-delay-3">
            9 js challenges to sharpen your JS skills. From arrays to React, all in one place.
          </p>
          <div className="brand-stats fade-up-delay-4">
            <div className="stat">
              <span className="stat-num">10</span>
              <span className="stat-label">Challenges</span>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <span className="stat-num">∞</span>
              <span className="stat-label">Practice Runs</span>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <span className="stat-num">1</span>
              <span className="stat-label">React Project</span>
            </div>
          </div>
          <div className="brand-chips">
            {["Arrays","Strings","Loops","React","ES6+"].map(c => (
              <span key={c} className="chip">{c}</span>
            ))}
          </div>
        </div>

        {/* Right panel - form */}
        <div className="auth-form-panel">
          <div className="auth-tabs">
            <button
              className={`auth-tab ${mode === "login" ? "active" : ""}`}
              onClick={() => { setMode("login"); setError(""); setSuccess(""); }}
            >
              Login
            </button>
            <button
              className={`auth-tab ${mode === "signup" ? "active" : ""}`}
              onClick={() => { setMode("signup"); setError(""); setSuccess(""); }}
            >
              Sign Up
            </button>
          </div>

          <div className="auth-header">
            <h2>{mode === "login" ? "Welcome back 👋" : "Create account ✨"}</h2>
            <p>{mode === "login" ? "Pick up where you left off." : "Join and start practicing today."}</p>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            {mode === "signup" && (
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Hasan Ahmed"
                  value={form.name}
                  onChange={handleChange}
                />
              </div>
            )}
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                name="password"
                placeholder="••••••••"
                value={form.password}
                onChange={handleChange}
              />
            </div>

            {error && <div className="auth-error">⚠ {error}</div>}
            {success && <div className="auth-success">✓ {success}</div>}

            <button type="submit" className="btn btn-primary auth-submit">
              {mode === "login" ? "Login →" : "Create Account →"}
            </button>
          </form>

          <p className="auth-switch">
            {mode === "login" ? "Don't have an account? " : "Already registered? "}
            <button
              className="link-btn"
              onClick={() => { setMode(mode === "login" ? "signup" : "login"); setError(""); setSuccess(""); }}
            >
              {mode === "login" ? "Sign Up" : "Login"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
