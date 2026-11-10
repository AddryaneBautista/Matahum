import Button from "../../../../components/Button/Button";
import { ROUTES } from "../../../../lib/constants";
import logoMark from "../../assets/favicon.svg";
import "./Navbar.css";

const LINKS = [
  { label: "Home", href: "#home" },
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  return (
    <header className="navbar">
      <a href="#home" className="navbar-logo">
        <img src={logoMark} alt="" className="navbar-logo-mark" />
        <span className="navbar-logo-text">Matahum</span>
      </a>

      <nav className="navbar-links">
        {LINKS.map(({ label, href }) => (
          <a key={label} href={href} className="navbar-link">{label}</a>
        ))}
      </nav>

      <Button href={ROUTES.LOGIN}>Teacher sign in</Button>
    </header>
  );
}
