import { useState, useEffect } from "react";
import AuthPage from "./pages/AuthPage";
import PortfolioPage from "./pages/PortfolioPage";
import "./index.css";

export default function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem("js_practice_user");
    if (saved) setUser(JSON.parse(saved));
  }, []);

  const handleLogin = (userData) => {
    localStorage.setItem("js_practice_user", JSON.stringify(userData));
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem("js_practice_user");
    setUser(null);
  };

  return (
    <div className="app">
      {!user ? (
        <AuthPage onLogin={handleLogin} />
      ) : (
        <PortfolioPage user={user} onLogout={handleLogout} />
      )}
    </div>
  );
}
