/**
 * Feature: Authenticated top bar
 * Purpose: Shows the app brand, the signed-in user's menu, and a logout action on internal pages.
 * Flow: on mount fetch /api/auth/me -> pass the user to UserMenu -> profile menu item navigates to profile -> logout clears the cookie-backed session and returns to login.
 * State: user holds the current account returned by the API (null while loading or on failure).
 * Dependencies: React useEffect/useState, useNavigate, api, ROUTES, UserMenu, TopBar.css.
 */
import "./TopBar.css";

import { api } from "@shared/api/http";
import { ROUTES } from "@shared/constants/constants";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import logo from "@/assets/logo.svg";

import UserMenu from "../UserMenu/UserMenu";

export default function TopBar() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  // Load the session user once; a failed request is ignored so the bar still renders.
  useEffect(() => {
    api("/api/auth/me")
      .then(setUser)
      .catch(() => {});
  }, []);

  const logout = () => {
    api("/api/auth/logout", { method: "POST" }).finally(() =>
      navigate(ROUTES.LOGIN, { replace: true }),
    );
  };

  return (
    <header className="top-bar">
      <Link className="top-bar-logo" to={ROUTES.CLASSES}>
        <img className="top-bar-logo-mark" src={logo} alt="" />
        <span className="top-bar-logo-text">Matahum</span>
      </Link>
      <UserMenu user={user} onProfile={() => navigate(ROUTES.PROFILE)} onLogout={logout} />
    </header>
  );
}
