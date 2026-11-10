import { useState } from "react";
import "./Register.css";
import logoMark from "./assets/logo-mark.svg";
import backgroundShapes from "./assets/background-shapes.svg";
import highlight from "./assets/highlight.svg";

export default function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <div className="register-page">
      <div className="register-shapes">
        <img src={backgroundShapes} alt="" />
      </div>

      <form className="register-form" onSubmit={handleSubmit}>
        <div className="register-logo">
          <img className="register-logo-mark" src={logoMark} alt="" />
          <span className="register-logo-text">Matahum</span>
        </div>

        <div className="register-title">
          <img className="register-title-highlight" src={highlight} alt="" />
          <h1 className="register-title-text">Create account</h1>
        </div>

        <div className="register-field">
          <label htmlFor="fullName">Full name</label>
          <input
            id="fullName"
            name="fullName"
            autoComplete="name"
            placeholder="Enter your full name"
            required
          />
        </div>

        <div className="register-field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="name@school.edu"
            required
          />
        </div>

        <div className="register-field">
          <label htmlFor="password">Password</label>
          <div className="register-input-wrap">
            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="Create a password"
              required
            />
            <button
              type="button"
              className="register-toggle"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
        </div>

        <div className="register-field">
          <label htmlFor="confirmPassword">Confirm password</label>
          <div className="register-input-wrap">
            <input
              id="confirmPassword"
              name="confirmPassword"
              type={showConfirm ? "text" : "password"}
              autoComplete="new-password"
              placeholder="Re-enter your password"
              required
            />
            <button
              type="button"
              className="register-toggle"
              onClick={() => setShowConfirm(!showConfirm)}
            >
              {showConfirm ? "Hide" : "Show"}
            </button>
          </div>
        </div>

        <button type="submit" className="register-submit">
          Create account
        </button>

        <p className="register-signin">
          <span className="register-signin-prompt">Already have an account?</span>
          <a href="/login">Sign in</a>
        </p>
      </form>
    </div>
  );
}