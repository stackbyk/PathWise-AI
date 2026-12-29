import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./login.css";

function Login() {
  const navigate = useNavigate();

  // Email and password authentication only
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // EMAIL / PASSWORD LOGIN
  const handleLogin = async (event) => {
    event.preventDefault();

    setError("");

    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    if (!password) {
      setError("Please enter your password.");
      return;
    }

    setLoading(true);

    try {
      const result = await login(email, password);

      if (result.success) {
        navigate("/dashboard");
      } else {
        setError(result.message || "Login failed. Please try again.");
      }
    } catch (error) {
      console.error("Login page error:", error);
      setError("Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // GO TO REGISTER
  const handleRegister = () => {
    navigate("/register");
  };

  return (
    <div className="login-page">
      {/* BRAND */}
      <div className="login-brand">PathWise AI</div>

      {/* HEADER */}
      <div className="login-header">
        <h1>Welcome Back</h1>
        <p>Continue your journey toward your dream career.</p>
      </div>

      {/* LOGIN CARD */}
      <div className="login-card">
        {/* LOGIN FORM */}
        <form className="login-form" onSubmit={handleLogin}>
          {/* EMAIL */}
          <div className="form-group">
            <label htmlFor="email">Email Address</label>

            <div className="input-wrapper">
              <span className="input-icon">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect
                    x="3"
                    y="5"
                    width="18"
                    height="14"
                    rx="2"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  />
                  <path
                    d="M4 7l8 6 8-6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  />
                </svg>
              </span>

              <input
                id="email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
                disabled={loading}
              />
            </div>
          </div>

          {/* PASSWORD */}
          <div className="form-group">
            <label htmlFor="password">Password</label>

            <div className="input-wrapper">
              <span className="input-icon">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect
                    x="5"
                    y="10"
                    width="14"
                    height="10"
                    rx="2"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  />
                  <path
                    d="M8 10V7a4 4 0 0 1 8 0v3"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  />
                </svg>
              </span>

              <input
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter your password"
                autoComplete="current-password"
                disabled={loading}
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                disabled={loading}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      d="M3 3l18 18"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />
                    <path
                      d="M10.58 10.58A2 2 0 0 0 13.4 13.4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />
                    <path
                      d="M9.88 5.1A10.8 10.8 0 0 1 12 4.9c5.2 0 8.5 5.1 8.5 5.1a15.8 15.8 0 0 1-3.18 3.6"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />
                    <path
                      d="M6.42 6.42C3.9 8.1 2.5 10 2.5 10s3.3 5.1 9.5 5.1c1.02 0 1.96-.15 2.82-.4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      d="M2.5 12s3.3-5.1 9.5-5.1S21.5 12 21.5 12 18.2 17.1 12 17.1 2.5 12 2.5 12z"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />
                    <circle
                      cx="12"
                      cy="12"
                      r="2.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* ERROR */}
          {error && <div className="login-error">{error}</div>}

          {/* LOGIN BUTTON */}
          <button type="submit" className="login-button" disabled={loading}>
            <span>{loading ? "Logging in..." : "Login"}</span>
            {!loading && <span className="login-arrow">→</span>}
          </button>
        </form>

        {/* REGISTER */}
        <div className="register-link">
          <span>Don't have an account?</span>

          <button type="button" onClick={handleRegister} disabled={loading}>
            Create an account
          </button>
        </div>
      </div>
    </div>
  );
}

export default Login;
