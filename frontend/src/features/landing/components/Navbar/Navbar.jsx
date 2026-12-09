// Landing-page navigation. Local isMenuOpen state toggles the responsive menu
// and closes it after a section link is selected.
import "./Navbar.css";

import Button from "@shared/components/Button/Button";
import { ROUTES } from "@shared/constants/constants";
import { useState } from "react";

import menu from "@/assets/icons/menu.svg";
import logo from "@/assets/logo.svg";

const LINKS = [
  { label: "Home", href: "#home" },
  { label: "Features", href: "#features" },
  { label: "How it Works", href: "#how-it-works" },
  { label: "About", href: "#about" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="navbar" id="home">
      <a href="#home" className="navbar-brand" aria-label="Matahum home">
        <img src={logo} alt="" className="navbar-brand-logo" />
        <span className="navbar-brand-name">Matahum</span>
      </a>

      <nav
        id="primary-navigation"
        className={`navbar-links ${isMenuOpen ? "is-open" : ""}`}
        aria-label="Primary navigation"
      >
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
          aria-expanded={isMenuOpen}
          aria-controls="primary-navigation"
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          <img src={menu} alt="" />
        </button>
      </div>
    </header>
  );
}
