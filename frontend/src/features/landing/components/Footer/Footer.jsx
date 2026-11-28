/**
 * Feature: Landing footer
 * Purpose: Closes the landing page with the brand, a short tagline, grouped links, and legal copy.
 * Flow: render brand block -> map LINK_COLUMNS into link groups -> render bottom note and copyright.
 * State: none; LINK_COLUMNS is a module-level constant.
 * Dependencies: logo, ROUTES, Footer.css.
 */
import "./Footer.css";

import logo from "../../../../assets/logo.svg";
import { ROUTES } from "../../../../lib/constants";

// TODO: verify intended targets; most footer hrefs are currently empty placeholders.
const LINK_COLUMNS = [
  {
    heading: "Product",
    links: [
      { label: "Features", href: "" },
      { label: "How it works", href: "" },
      { label: "For teachers", href: "" },
    ],
  },
  {
    heading: "Project",
    links: [
      { label: "About", href: "" },
      { label: "Contact", href: "" },
    ],
  },
  {
    heading: "Access",
    links: [{ label: "Sign in", href: ROUTES.LOGIN }],
  },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-top-brand">
          <a href="#home" className="footer-top-brand-logo">
            <img src={logo} alt="" className="footer-top-brand-logo-mark" />
            <span className="footer-top-brand-logo-text">Matahum</span>
          </a>
          <p className="footer-top-brand-tagline">
            An AI-assisted literacy assistant that helps teachers find reading comprehension gaps
            early.
          </p>
        </div>

        <nav className="footer-top-links">
          {/* Each group renders its heading followed by its links. */}
          {LINK_COLUMNS.map((col) => (
            <div key={col.heading} className="footer-top-links-column">
              <p className="footer-top-links-column-heading">{col.heading}</p>
              {col.links.map((link) => (
                <a key={link.label} href={link.href} className="footer-top-links-column-link">
                  {link.label}
                </a>
              ))}
            </div>
          ))}
        </nav>
      </div>

      <div className="footer-bottom">
        <p>
          Built for teachers. We check and you review and verify every score. Intervene when needed.
        </p>
        <p>© 2026 Matahum · Team ProCrammers</p>
      </div>
    </footer>
  );
}
