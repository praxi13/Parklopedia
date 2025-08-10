import React, { useState } from "react";
import "./LoginPage.css";

const SAMPLE_ID = "user123";
const SAMPLE_PASSWORD = "password123";

function LoginPage({ onLogin }) {
  const [loginId, setLoginId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (loginId === SAMPLE_ID && password === SAMPLE_PASSWORD) {
      setError("");
      if (onLogin) onLogin();
      // Redirect or update app state as needed
    } else {
      setError("Invalid login ID or password.");
    }
  };

  return (
    <div className="login-container">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Login ID:</label>
          <input
            type="text"
            value={loginId}
            onChange={(e) => setLoginId(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Password:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        {error && <div className="error">{error}</div>}
        <button type="submit">Login</button>
      </form>
      <div className="sample-credentials">
        <p><strong>Sample Login ID:</strong> user123</p>
        <p><strong>Sample Password:</strong> password123</p>
      </div>
    </div>
  );
}

export default LoginPage;