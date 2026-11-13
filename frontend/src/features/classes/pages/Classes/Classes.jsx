import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../../../../lib/api";
import { ROUTES } from "../../../../lib/constants";
import "./Classes.css";
import logoMark from "../../assets/favicon.svg";
import chevronDown from "../../assets/icon-chevron.svg";
import highlight from "../../assets/highlight.svg";
import dotPattern from "../../assets/dot-grid.svg";
import arrowRight from "../../assets/icon-arrowright.svg";
import plus from "../../assets/icon-plus.svg";

const CLASSES = [
  { id: 1, name: "Grade 7 · Sampaguita", subject: "English", students: 38, tint: "butter" },
  { id: 2, name: "Grade 7 · Dahlia", subject: "Filipino", students: 36, tint: "blue" },
  { id: 3, name: "Grade 8 · Narra", subject: "English", students: 41, tint: "blush" },
  { id: 4, name: "Grade 9 · Molave", subject: "Filipino", students: 35, tint: "sand" },
];

export default function Classes({ onAddClass }) {
  const [user, setUser] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    api("/api/auth/me").then(setUser).catch(() => {});
  }, []);

  useEffect(() => {
    const close = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    navigate(ROUTES.LOGIN, { replace: true });
  };

  return (
    <div className="classes-page">
      <header className="classes-top-bar">
        <div className="classes-logo">
          <img className="classes-logo-mark" src={logoMark} alt="" />
          <span className="classes-logo-text">Matahum</span>
        </div>

        <div className="classes-menu" ref={menuRef}>
          <button
            className="classes-teacher-menu"
            aria-haspopup="menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span className="classes-avatar">
              {user ? user.firstName[0] + user.lastName[0] : ""}
            </span>
            <span className="classes-teacher-name">{user ? `${user.lastName}` : ""}</span>
            <img
              className={`classes-chevron${menuOpen ? " classes-chevron-open" : ""}`}
              src={chevronDown}
              alt=""
            />
          </button>
          {menuOpen && (
            <div className="classes-dropdown" role="menu">
              <button className="classes-dropdown-item" role="menuitem" onClick={logout}>
                Log out
              </button>
            </div>
          )}
        </div>
      </header>

      <main className="classes-content">
        <div className="classes-header">
          <p className="classes-eyebrow">School year 2026–2027</p>
          <h1 className="classes-title">
            <img className="classes-title-highlight" src={highlight} alt="" />
            <span className="classes-title-text">Your classes</span>
          </h1>
        </div>

        <div className="classes-grid">
          {CLASSES.map((item) => (
            <article key={item.id} className={`classes-card classes-card-${item.tint}`}>
              <div className="classes-card-header">
                <div className="classes-card-titles">
                  <h2 className="classes-card-name">{item.name}</h2>
                  <p className="classes-card-subject">{item.subject}</p>
                </div>
                <img className="classes-card-dots" src={dotPattern} alt="" />
              </div>
              <div className="classes-card-footer">
                <p className="classes-card-count">
                  <span className="classes-card-number">{item.students}</span>
                  <span className="classes-card-label">students</span>
                </p>
                <button
                  className="classes-card-open"
                  aria-label={`Open ${item.name}`}
                  onClick={() => navigate(`${ROUTES.CLASSES}/${item.id}`)}
                >
                  <img src={arrowRight} alt="" />
                </button>
              </div>
            </article>
          ))}

          <button className="classes-add" onClick={onAddClass}>
            <span className="classes-add-icon">
              <img src={plus} alt="" />
            </span>
            <span className="classes-add-title">Add class</span>
            <span className="classes-add-caption">Set up a new section</span>
          </button>
        </div>
      </main>
    </div>
  );
}
