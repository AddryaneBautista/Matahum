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
    return (
      <button type={type} className={className} {...rest}>
        {children}
      </button>
    );
  }
  if (href.startsWith("/")) {
    return (
      <Link to={href} className={className} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={className} {...rest}>
      {children}
    </a>
  );
}
