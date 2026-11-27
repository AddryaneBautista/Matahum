/**
 * Feature: Shared button
 * Purpose: Renders a consistent action, navigation link, or external link with the same visual styles.
 * Flow: build variant/tone classes -> render a <button> when no href -> render a router <Link> for internal paths -> render a plain <a> for external URLs.
 * State: none; appearance comes from the variant and tone props.
 * Dependencies: react-router-dom Link, Button.css.
 */
import "./Button.css";

import { Link } from "react-router-dom";

export default function Button({
  href,
  variant = "primary",
  tone = "light",
  type = "button",
  children,
  ...rest
}) {
  const className = `btn btn-${variant} btn-${tone}`;
  if (!href) {
    // No destination means a normal action button; extra props such as onClick or disabled pass through.
    return (
      <button type={type} className={className} {...rest}>
        {children}
      </button>
    );
  }
  if (href.startsWith("/")) {
    // Internal paths use client-side navigation so the page does not reload.
    return (
      <Link to={href} className={className} {...rest}>
        {children}
      </Link>
    );
  }
  // Anything else is treated as an external/anchor URL.
  return (
    <a href={href} className={className} {...rest}>
      {children}
    </a>
  );
}
