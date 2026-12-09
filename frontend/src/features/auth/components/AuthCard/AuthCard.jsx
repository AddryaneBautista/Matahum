// Shared auth form shell. It displays the selected form's children, submit
// handler, error message and footer actions; the individual auth forms own
// validation, API calls and navigation.
import "./AuthCard.css";

import { ROUTES } from "@shared/constants/constants";
import { Link } from "react-router-dom";

import logoMark from "@/assets/logo.svg";

export default function AuthCard({
  title,
  description,
  submitLabel,
  error,
  footerPrompt,
  footerLabel,
  onFooterClick,
  onSubmit,
  children,
}) {
  return (
    <form className="auth-card" onSubmit={onSubmit}>
      <Link className="auth-logo" to={ROUTES.HOME}>
        <img className="auth-logo-mark" src={logoMark} alt="" />
        <span className="auth-logo-name">Matahum</span>
      </Link>

      <div className="auth-heading">
        <h1 className="auth-title">
          <span className="title-highlight">{title}</span>
        </h1>

        {description && <p className="auth-description">{description}</p>}
      </div>

      {children}

      <button className="auth-submit" type="submit">
        {submitLabel}
      </button>

      {error && <p className="auth-error">{error}</p>}

      <p className="auth-footer">
        <span className="auth-footer-prompt">{footerPrompt}</span>

        <button className="auth-footer-link" type="button" onClick={onFooterClick}>
          {footerLabel}
        </button>
      </p>
    </form>
  );
}
