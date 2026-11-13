import { NavLink, Link, Outlet, useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { api } from "../../../../lib/api";
import { ROUTES } from "../../../../lib/constants";
import logoMark from "../../assets/favicon.svg";
import highlight from "../../assets/highlight.svg";
import "./ClassDashboard.css";

export default function ClassDashboard() {
  const { classId } = useParams();
  const navigate = useNavigate();
  const [classroom, setClassroom] = useState(null);

  useEffect(() => {
    api(`/api/classrooms/${classId}`).then(setClassroom).catch(() => navigate(ROUTES.CLASSES, { replace: true }));
  }, [classId, navigate]);

  return (
    <div className="page">
      <header className="top-bar">
        <div className="logo">
          <img className="logo__mark" src={logoMark} alt="" />
          <span className="logo__text">Matahum</span>
        </div>
      </header>

      <main className="content">
        <div className="page-header">
          <Link className="back-link" to={ROUTES.CLASSES}>← All classes</Link>
          <p className="eyebrow">Class dashboard · {classroom?.subject}</p>
          <h1 className="title">
            <img className="title__highlight" src={highlight} alt="" />
            <span className="title__text">{classroom?.name}</span>
          </h1>
        </div>

        <nav className="tabs">
          <NavLink end to="" className={({ isActive }) => (isActive ? "tab tab--active" : "tab")}>Overview</NavLink>
          <NavLink to="materials" className={({ isActive }) => (isActive ? "tab tab--active" : "tab")}>Class materials</NavLink>
        </nav>

        <Outlet />
      </main>
    </div>
  );
}
