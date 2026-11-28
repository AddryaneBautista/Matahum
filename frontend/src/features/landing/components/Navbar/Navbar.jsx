/**
 * Feature: Landing navbar
 * Purpose: Gives visitors the brand, section links, and a Sign in action, with a collapsible menu on mobile.
 * Flow: toggle menu state on the hamburger -> show/hide the link panel -> clicking any link closes the panel -> desktop layout always shows links and the desktop Sign in button.
 * State: isMenuOpen controls the mobile link panel and the is-open class.
 * Dependencies: React useState, menu/logo icons, Button, ROUTES, Navbar.css.
 */
import "./Navbar.css";

import { useState } from "react";

import menu from "../../../../assets/icons/menu.svg";
import logo from "../../../../assets/logo.svg";
import Button from "../../../../components/Button/Button";
import { ROUTES } from "../../../../lib/constants";

// TODO: verify intended section targets; these hrefs are currently empty placeholders.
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

      {/* is-open is only meaningful below the desktop breakpoint. */}
      <nav className={`navbar-links ${isMenuOpen ? "is-open" : ""}`}>
        {LINKS.map(({ label, href }) => (
          <a
            key={label}
            href={href}
            className="navbar-links-link"
            // Any navigation closes the mobile panel.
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
          {/* Separate desktop Sign in button because the link panel is hidden there. */}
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
