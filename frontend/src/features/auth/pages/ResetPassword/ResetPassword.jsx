import "./ResetPassword.css";
import markIcon from "./assets/mark.svg";
import highlightIcon from "./assets/highlight.svg";

export default function ResetPassword() {
  return (
    <div className="reset-page">
      <div className="reset-card">
        <div className="reset-logo">
          <img className="reset-logo-mark" src={markIcon} alt="" />
          <p className="reset-logo-text">Matahum</p>
        </div>
        <div className="reset-heading">
          <div className="reset-title">
            <img className="reset-highlight" src={highlightIcon} alt="" />
            <p className="reset-title-text">Reset password</p>
          </div>
          <p className="reset-description">
            Enter the email you signed up with and we&apos;ll send you a link to reset your password.
          </p>
        </div>
        <form className="reset-form" onSubmit={(event) => event.preventDefault()}>
          <label className="reset-field">
            <span className="reset-label">Email</span>
            <input className="reset-input" type="email" placeholder="name@school.edu" />
          </label>
          <button className="reset-button" type="submit">
            Send reset link
          </button>
        </form>
        <p className="reset-signin">
          <span>Remembered your password?</span>
          <a className="reset-signin-link" href="/login">
            Sign in
          </a>
        </p>
      </div>
    </div>
  );
}