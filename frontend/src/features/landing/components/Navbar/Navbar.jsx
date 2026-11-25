import "./Navbar.css";

import { useState } from "react";

import menu from "../../../../assets/icons/menu.svg";
import logo from "../../../../assets/logo.svg";
import Button from "../../../../components/Button/Button";
import { ROUTES } from "../../../../lib/constants";

const LINKS = [
  { label: "Home", href: "" },
  { label: "Features", href: "" },
  { label: "How it Works", href: "" },
  { label: "About", href: "" },
  { label: "Contact", href: "" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <a href="" className="navbar-brand">
        <img src={logo} alt="" className="navbar-brand-logo" />
        <span className="navbar-brand-name">Matahum</span>
      </a>

      <nav className={`navbar-links ${isMenuOpen ? "is-open" : ""}`}>
        {LINKS.map(({ label, href }) => (
          <a
            key={label}
            href={href}
            className="navbar-links-link"
            onClick={() => setIsMenuOpen(false)}
          >
            {label}
          </a>
        ))}
        <div className="navbar-links-actions">
          <Button href={ROUTES.LOGIN}>Sign in</Button>
        </div>
      </nav>

      <div className="navbar-actions">
        <div className="navbar-actions-desktop">
          <Button href={ROUTES.LOGIN}>Sign in</Button>
        </div>
        <button
          type="button"
          className="navbar-actions-toggle"
          onClick={() => setIsMenuOpen((prev) => !prev)}
        >
          <img src={menu} alt="" />
        </button>
      </div>
    </header>
  );
}
