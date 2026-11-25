import "./AuthCard.css";

import logoMark from "../../../../assets/logo.svg";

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
      <div className="auth-card-logo">
        <img className="auth-card-logo-mark" src={logoMark} />
        <span className="auth-card-logo-text">Matahum</span>
      </div>

      <div className="auth-card-heading">
        <h1 className="auth-card-title">
          <span className="auth-card-title-text">{title}</span>
        </h1>
        {description && <p className="auth-card-description">{description}</p>}
      </div>

      {children}

      <button className="auth-card-submit" type="submit">
        {submitLabel}
      </button>
      {error && <p className="auth-card-error">{error}</p>}

      <p className="auth-card-footer">
        <span className="auth-card-footer-prompt">{footerPrompt}</span>
        <button className="auth-card-footer-link" type="button" onClick={onFooterClick}>
          {footerLabel}
        </button>
      </p>
    </form>
  );
}
