import { ROUTES } from "../../../../lib/constants";
import logoMark from "../../assets/favicon.svg";
import "./Footer.css";

const LINK_COLUMNS = [
  {
    heading: "Product",
    links: [
      { label: "Features", href: "#features" },
      { label: "How it works", href: "#how-it-works" },
      { label: "For teachers", href: "#for-teachers" },
    ],
  },
  {
    heading: "Project",
    links: [
      { label: "About", href: "#about" },
      { label: "Contact", href: "#contact" },
    ],
  },
  {
    heading: "Access",
    links: [{ label: "Teacher sign in", href: ROUTES.LOGIN }],
  },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="footer__brand">
          <a href="#home" className="footer__logo">
            <img src={logoMark} alt="" className="footer__logo-mark" />
            <span className="footer__logo-text">Matahum</span>
          </a>
          <p className="footer__tagline">
            An AI-assisted literacy assistant that helps teachers find reading
            comprehension gaps early.
          </p>
        </div>

        <nav className="footer__links">
          {LINK_COLUMNS.map((col) => (
            <div key={col.heading} className="footer__column">
              <p className="footer__heading">{col.heading}</p>
              {col.links.map((link) => (
                <a key={link.label} href={link.href} className="footer__link">
                  {link.label}
                </a>
              ))}
            </div>
          ))}
        </nav>
      </div>

      <div className="footer__bottom">
        <p>Built for teachers. You review and verify every score.</p>
        <p>© 2026 Matahum · Team ProCrammers</p>
      </div>
    </footer>
  );
}
