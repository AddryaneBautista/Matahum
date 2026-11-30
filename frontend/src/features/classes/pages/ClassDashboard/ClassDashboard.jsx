/**
 * Feature: Class dashboard shell
 * Purpose: Shows one class's header and tabs, lets the teacher delete the class, and hosts the student overview and uploads sub-pages.
 * Flow: read classId from the URL -> fetch /api/classrooms/:id -> render class name/subject -> nested route renders StudentList or MaterialList with the classroom in outlet context; a failed load redirects to the classes list; Delete class confirms, DELETEs, and returns to the classes list.
 * State: classroom holds the fetched class (null until loaded); dropping shows the delete confirmation dialog.
 * Dependencies: React useEffect/useState, react-router-dom Link/NavLink/Outlet/useNavigate/useParams, Button, ConfirmDialog, TopBar, api, ROUTES, ClassDashboard.css.
 */
import "./ClassDashboard.css";

import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useNavigate, useParams } from "react-router-dom";

import Button from "../../../../components/Button/Button";
import CircleButton from "../../../../components/CircleButton/CircleButton";
import ConfirmDialog from "../../../../components/ConfirmDialog/ConfirmDialog";
import TopBar from "../../../../components/TopBar/TopBar";
import { api } from "../../../../lib/api";
import { ROUTES } from "../../../../lib/constants";

// NavLink adds the active modifier so the current tab can be underlined.
const tabClass = ({ isActive }) =>
  `class-dashboard-tabs-tab${isActive ? " class-dashboard-tabs-tab-active" : ""}`;

export default function ClassDashboard() {
  const { classId } = useParams();
  const navigate = useNavigate();
  const [classroom, setClassroom] = useState(null);
  const [dropping, setDropping] = useState(false);

  useEffect(() => {
    api(`/api/classrooms/${classId}`)
      .then(setClassroom)
      // Missing or inaccessible classes fall back to the classes list instead of an empty dashboard.
      .catch(() => navigate(ROUTES.CLASSES, { replace: true }));
  }, [classId, navigate]);

  const dropClass = () =>
    api(`/api/classrooms/${classId}`, { method: "DELETE" }).then(() => {
      setDropping(false);
      navigate(ROUTES.CLASSES, { replace: true });
    });

  return (
    <div className="class-dashboard">
      <TopBar />
      <main className="class-dashboard-content">
        <div className="class-dashboard-header">
          <Link className="class-dashboard-header-back" to={ROUTES.CLASSES}>
            <CircleButton back />
            <span>Back</span>
          </Link>
          <div className="class-dashboard-header-row">
            <div className="class-dashboard-header-titles">
              {/* Subject is appended only after the class request resolves. */}
              <p className="class-dashboard-header-eyebrow">
                Class dashboard{classroom ? ` · ${classroom.subject}` : ""}
              </p>
              <h1 className="class-dashboard-header-title">
                <span className="class-dashboard-header-title-text title-highlight">
                  {classroom ? `Grade ${classroom.name}` : ""}
                </span>
              </h1>
            </div>
            {classroom && (
              <Button variant="danger-outline" onClick={() => setDropping(true)}>
                Delete class
              </Button>
            )}
          </div>
        </div>

        <nav className="class-dashboard-tabs">
          {/* end keeps Overview active only on the exact class URL, not on /materials. */}
          <NavLink className={tabClass} to="" end>
            Overview
          </NavLink>
          <NavLink className={tabClass} to="materials">
            Class materials
          </NavLink>
        </nav>

        {/* Sub-pages read classroom from outlet context to avoid refetching it. */}
        <Outlet context={{ classroom }} />
      </main>

      {dropping && (
        <ConfirmDialog
          title={`Delete ${classroom?.name}?`}
          description={`This also removes its ${classroom?.studentCount ?? 0} students and their scores. This can't be undone.`}
          confirmLabel="Delete class"
          onCancel={() => setDropping(false)}
          onConfirm={dropClass}
        />
      )}
    </div>
  );
}
