import { useState } from "react";
import "./Login.css";
import logoMark from "../../assets/favicon.svg";
import backgroundShapes from "../../assets/background-shapes.svg";
import highlight from "../../assets/highlight.svg";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <main className="login-page">
      <div className="login-page__shapes">
        <img src={backgroundShapes} alt="" />
      </div>

      <form className="login-card" onSubmit={handleSubmit}>
        <div className="login-card__logo">
          <img className="login-card__logo-mark" src={logoMark} alt="" />
          <span className="login-card__logo-text">Matahum</span>
        </div>

        <div className="login-card__title">
          <img className="login-card__highlight" src={highlight} alt="" />
          <h1>Sign in</h1>
        </div>

        <div className="field">
          <label className="field__label" htmlFor="email">Email</label>
          <div className="field__control">
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="name@school.edu"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
        </div>

        <div className="field">
          <label className="field__label" htmlFor="password">Password</label>
          <div className="field__control">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button
              type="button"
              className="field__action"
              onClick={() => setShowPassword((v) => !v)}
              aria-pressed={showPassword}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
        </div>

        <button type="submit" className="btn-primary">Sign in</button>
      </form>
    </main>
  );
}