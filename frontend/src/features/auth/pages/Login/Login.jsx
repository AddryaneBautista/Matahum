import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../../../../lib/api";
import { ROUTES } from "../../../../lib/constants";
import "./Login.css";
import logoMark from "../../assets/favicon.svg";
import highlight from "../../assets/highlight.svg";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const { email, password } = e.target.elements;
    try {
      const { token } = await api("/api/auth/login", {
        method: "POST",
        body: { email: email.value, password: password.value },
      });
      localStorage.setItem("token", token);
      navigate(ROUTES.CLASSES);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <main className="login-page">
      <form className="login-card" onSubmit={handleSubmit}>
        <div className="login-card-logo">
          <img className="login-card-logo-mark" src={logoMark} alt="" />
          <span className="login-card-logo-text">Matahum</span>
        </div>

        <div className="login-card-title">
          <img className="login-card-highlight" src={highlight} alt="" />
          <h1>Sign in</h1>
        </div>

        <div className="login-field">
          <label className="login-field-label" htmlFor="email">Email</label>
          <div className="login-field-control">
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="name@school.edu"
              required
            />
          </div>
        </div>

        <div className="login-field">
          <label className="login-field-label" htmlFor="password">Password</label>
          <div className="login-field-control">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder="Enter your password"
              required
            />
            <button
              type="button"
              className="login-field-action"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
        </div>

        <button type="submit" className="login-submit">Sign in</button>
        {error && <p role="alert" className="login-error">{error}</p>}

        <p className="login-signup">
          <span className="login-signup-prompt">Don't have an account?</span>
          <Link to={ROUTES.REGISTER}>Create account</Link>
        </p>
      </form>
    </main>
  );
}
