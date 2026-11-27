/**
 * Feature: User menu
 * Purpose: Shows the signed-in user's initials and last name with a dropdown for profile and logout.
 * Flow: click the trigger to toggle the dropdown -> selecting Profile or Log out calls the parent handler -> clicking outside closes the menu.
 * State: open controls dropdown visibility; user supplies the display name and initials.
 * Dependencies: React useEffect/useRef/useState, dropdown icon, UserMenu.css.
 */
import "./UserMenu.css";

import { useEffect, useRef, useState } from "react";

import dropdown from "../../assets/icons/dropdown.svg";

export default function UserMenu({ user, onProfile, onLogout }) {
  const ref = useRef(null);
  const [open, setOpen] = useState(false);

  // Close on any outside mousedown so the menu does not stay open while interacting with the page.
  useEffect(() => {
    const close = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    // Cleanup prevents a listener leak if the bar unmounts.
    return () => document.removeEventListener("mousedown", close);
  }, []);

  return (
    <div className="user-menu" ref={ref}>
      <button className="user-menu-trigger" onClick={() => setOpen((v) => !v)}>
        {/* Initials are derived from the first letters of the first and last names. */}
        <span className="user-menu-avatar">{user ? user.firstName[0] + user.lastName[0] : ""}</span>
        <span className="user-menu-name">{user ? user.lastName : ""}</span>
        <img
          className={`user-menu-chevron${open ? " user-menu-chevron-open" : ""}`}
          src={dropdown}
          alt=""
        />
      </button>
      {open && (
        // Dropdown actions are buttons; the parent decides where each one navigates.
        <div className="user-menu-dropdown">
          <button className="user-menu-dropdown-item" onClick={onProfile}>
            Profile
          </button>
          <button className="user-menu-dropdown-item" onClick={onLogout}>
            Log out
          </button>
        </div>
      )}
    </div>
  );
}
