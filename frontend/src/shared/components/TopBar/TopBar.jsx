// Shared signed-in header. It requests GET /api/auth/me for the menu user;
// logout POSTs /api/auth/logout and navigates to login when the request settles.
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
        <img className="top-bar-mark" src={logo} alt="" />
        <span className="top-bar-name">Matahum</span>
      </Link>
      <UserMenu user={user} onProfile={() => navigate(ROUTES.PROFILE)} onLogout={logout} />
    </header>
  );
}
