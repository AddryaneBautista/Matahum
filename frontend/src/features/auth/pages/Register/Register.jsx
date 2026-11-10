import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../../../../lib/api";
import { ROUTES } from "../../../../lib/constants";
import "./Register.css";
import logoMark from "../../assets/favicon.svg";
import highlight from "../../assets/highlight.svg";

export default function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const { fullName, email, password, confirmPassword } = e.target.elements;
    if (password.value !== confirmPassword.value) return setError("Passwords do not match");
    const [firstName, ...rest] = fullName.value.trim().split(/\s+/);
    try {
      const { token } = await api("/api/auth/register", {
        method: "POST",
        body: {
          firstName,
          lastName: rest.join(" ") || "-",
          email: email.value,
          password: password.value,
        },
      });
      localStorage.setItem("token", token);
      navigate(ROUTES.CLASSES);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <main className="register-page">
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
            autoComplete="name"
            placeholder="Enter your full name"
            required
          />
        </div>

        <div className="register-field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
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
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="Create a password"
              minLength={8}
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

        <button type="submit" className="register-submit">Create account</button>
        {error && <p role="alert" className="register-error">{error}</p>}

        <p className="register-signin">
          <span className="register-signin-prompt">Already have an account?</span>
          <Link to={ROUTES.LOGIN}>Sign in</Link>
        </p>
      </form>
    </main>
  );
}
