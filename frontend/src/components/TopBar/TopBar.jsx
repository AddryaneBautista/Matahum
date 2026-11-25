import "./TopBar.css";

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import logo from "../../assets/logo.svg";
import { api } from "../../lib/api";
import { ROUTES } from "../../lib/constants";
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
    localStorage.removeItem("token");
    navigate(ROUTES.LOGIN, { replace: true });
  };

  return (
    <header className="top-bar">
      <div className="top-bar-logo">
        <img className="top-bar-logo-mark" src={logo} alt="" />
        <span className="top-bar-logo-text">Matahum</span>
      </div>
      <UserMenu user={user} onProfile={() => navigate(ROUTES.PROFILE)} onLogout={logout} />
    </header>
  );
}
