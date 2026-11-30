/**
 * Feature: Auth card layout
 * Purpose: Provides the shared frame for every auth form: brand, title, fields, submit, error, and footer link.
 * Flow: parent supplies copy and handlers -> card renders children fields -> submit triggers the parent's onSubmit -> error text appears when supplied -> footer button switches auth views.
 * State: none local; title, error, and handlers come from props.
 * Dependencies: logo asset, AuthCard.css.
 */
import "./AuthCard.css";

import { Link } from "react-router-dom";

import logoMark from "../../../../assets/logo.svg";
import { getToken } from "../../../../lib/api";
import { ROUTES } from "../../../../lib/constants";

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
      <Link className="auth-card-logo" to={getToken() ? ROUTES.CLASSES : ROUTES.HOME}>
        <img className="auth-card-logo-mark" src={logoMark} alt="" />
        <span className="auth-card-logo-text">Matahum</span>
      </Link>

      <div className="auth-card-heading">
        <h1 className="auth-card-title">
          <span className="title-highlight">{title}</span>
        </h1>
        {/* Description is optional; login and register screens omit it. */}
        {description && <p className="auth-card-description">{description}</p>}
      </div>

      {/* Form-specific fields are composed by the parent form component. */}
      {children}

      <button className="auth-card-submit" type="submit">
        {submitLabel}
      </button>
      {/* Only render the error region when there is a message to show. */}
      {error && <p className="auth-card-error">{error}</p>}

      <p className="auth-card-footer">
        <span className="auth-card-footer-prompt">{footerPrompt}</span>
        {/* type="button" keeps the footer link from submitting the auth form. */}
        <button className="auth-card-footer-link" type="button" onClick={onFooterClick}>
          {footerLabel}
        </button>
      </p>
    </form>
  );
}
