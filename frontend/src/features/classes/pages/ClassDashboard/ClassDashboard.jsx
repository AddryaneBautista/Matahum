import "./ClassDashboard.css";

import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useNavigate, useParams } from "react-router-dom";

import highlight from "../../../../assets/highlight.svg";
import TopBar from "../../../../components/TopBar/TopBar";
import { api } from "../../../../lib/api";
import { ROUTES } from "../../../../lib/constants";

const tabClass = ({ isActive }) =>
  `class-dashboard-tabs-tab${isActive ? " class-dashboard-tabs-tab-active" : ""}`;

export default function ClassDashboard() {
  const { classId } = useParams();
  const navigate = useNavigate();
  const [classroom, setClassroom] = useState(null);

  useEffect(() => {
    api(`/api/classrooms/${classId}`)
      .then(setClassroom)
      .catch(() => navigate(ROUTES.CLASSES, { replace: true }));
  }, [classId, navigate]);

  return (
    <div className="class-dashboard">
      <TopBar />
      <main className="class-dashboard-content">
        <div className="class-dashboard-header">
          <Link className="class-dashboard-header-back" to={ROUTES.CLASSES}>
            ← All classes
          </Link>
          <p className="class-dashboard-header-eyebrow">
            Class dashboard{classroom ? ` · ${classroom.subject}` : ""}
          </p>
          <h1 className="class-dashboard-header-title">
            <img className="class-dashboard-header-title-highlight" src={highlight} alt="" />
            <span className="class-dashboard-header-title-text">{classroom?.name}</span>
          </h1>
        </div>

        <nav className="class-dashboard-tabs">
          <NavLink className={tabClass} to="" end>
            Overview
          </NavLink>
          <NavLink className={tabClass} to="materials">
            Uploads
          </NavLink>
        </nav>

        <Outlet context={{ classroom }} />
      </main>
    </div>
  );
}
