import logoMark from "../../assets/favicon.svg";
import "./Navbar.css";

const LINKS = [
  { label: "Home", href: "#home" },
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
  { label: "For teachers", href: "#for-teachers" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  return (
    <header className="navbar">
      <a href="#home" className="navbar__logo" aria-label="Matahum home">
        <img src={logoMark} alt="" className="navbar__logo-mark" />
        <span className="navbar__logo-text">Matahum</span>
      </a>

      <nav className="navbar__links" aria-label="Primary">
        {LINKS.map(({ label, href }) => (
          <a key={label} href={href} className="navbar__link">
            {label}
          </a>
        ))}
      </nav>

      <a href="/teacher/sign-in" className="navbar__cta">
        Teacher sign in
      </a>
    </header>
  );
}