// User dropdown with local open state. A document mousedown listener closes it
// when clicking outside the referenced menu and is removed when unmounted.
import "./UserMenu.css";

import { useEffect, useRef, useState } from "react";

import dropdown from "@/assets/icons/dropdown.svg";

export default function UserMenu({ user, onProfile, onLogout }) {
  const ref = useRef(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const close = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  return (
    <div className="user-menu" ref={ref}>
      <button className="user-menu-trigger" onClick={() => setOpen((v) => !v)}>
        <span className="user-menu-avatar">{user ? user.firstName[0] + user.lastName[0] : ""}</span>
        <span className="user-menu-name">{user ? user.lastName : ""}</span>
        <img className={`user-menu-chevron${open ? " chevron-open" : ""}`} src={dropdown} alt="" />
      </button>
      {open && (
        <div className="user-menu-dropdown">
          <button className="user-menu-item" onClick={onProfile}>
            Profile
          </button>
          <button className="user-menu-item" onClick={onLogout}>
            Log out
          </button>
        </div>
      )}
    </div>
  );
}
