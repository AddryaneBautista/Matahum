// Shared class dashboard layout. It reads classCode from the URL, GETs class
// details, displays nested tabs, and passes classroom data to child routes.
// Deletion is confirmed first, then DELETEs the class and returns to /classes.
import "./ClassDashboard.css";

import { api } from "@shared/api/http";
import Button from "@shared/components/Button/Button";
import CircleButton from "@shared/components/CircleButton/CircleButton";
import ConfirmDialog from "@shared/components/ConfirmDialog/ConfirmDialog";
import TopBar from "@shared/components/TopBar/TopBar";
import { ROUTES } from "@shared/constants/constants";
import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useNavigate, useParams } from "react-router-dom";
const tabClass = ({ isActive }) => `dashboard-tab${isActive ? " dashboard-tab-active" : ""}`;

export default function ClassDashboard() {
  const { classCode } = useParams();
  const navigate = useNavigate();
  const [classroom, setClassroom] = useState(null);
  const [dropping, setDropping] = useState(false);

  useEffect(() => {
    api(`/api/classrooms/${classCode}`)
      .then(setClassroom)
      .catch(() => navigate(ROUTES.CLASSES, { replace: true }));
  }, [classCode, navigate]);

  const dropClass = () =>
    api(`/api/classrooms/${classCode}`, { method: "DELETE" }).then(() => {
      setDropping(false);
      navigate(ROUTES.CLASSES, { replace: true });
    });

  return (
    <div className="class-dashboard">
      <TopBar />
      <main className="class-dashboard-content">
        <div className="dashboard-header">
          <Link className="dashboard-back" to={ROUTES.CLASSES}>
            <CircleButton back />
            <span>Back</span>
          </Link>
          <div className="dashboard-heading">
            <div className="dashboard-heading-text">
              <h1 className="dashboard-title">
                <span className="dashboard-title title-highlight">
                  {classroom ? `${classroom.section}` : ""}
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
          <NavLink className={tabClass} to="" end>
            Overview
          </NavLink>
          <NavLink className={tabClass} to="assessment">
            Assessment
          </NavLink>
          <NavLink className={tabClass} to="reports">
            Reports
          </NavLink>
        </nav>

        <Outlet context={{ classroom }} />
      </main>

      {dropping && (
        <ConfirmDialog
          title={`Delete ${classroom?.section}?`}
          description={`This also removes its ${classroom?.studentCount ?? 0} students and their scores. This can't be undone.`}
          confirmLabel="Delete class"
          onCancel={() => setDropping(false)}
          onConfirm={dropClass}
        />
      )}
    </div>
  );
}
