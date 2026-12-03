/**
 * Feature: Auth card layout
 * Purpose: Provides the shared frame for every auth form: brand, title, fields, submit, error, and footer link.
 * Flow: parent supplies copy and handlers -> card renders children fields -> submit triggers the parent's onSubmit -> error text appears when supplied -> footer button switches auth views.
 * State: none local; title, error, and handlers come from props.
 * Dependencies: logo asset, AuthCard.css.
 */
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
        {/* Description is optional; login and register screens omit it. */}
        {description && <p className="auth-description">{description}</p>}
      </div>

      {/* Form-specific fields are composed by the parent form component. */}
      {children}

      <button className="auth-submit" type="submit">
        {submitLabel}
      </button>
      {/* Only render the error region when there is a message to show. */}
      {error && <p className="auth-error">{error}</p>}

      <p className="auth-footer">
        <span className="auth-footer-prompt">{footerPrompt}</span>
        {/* type="button" keeps the footer link from submitting the auth form. */}
        <button className="auth-footer-link" type="button" onClick={onFooterClick}>
          {footerLabel}
        </button>
      </p>
    </form>
  );
}
