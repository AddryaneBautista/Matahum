/**
 * Feature: Class card
 * Purpose: Displays one class section, its subject, and student count, with a shortcut into the class dashboard.
 * Flow: parent supplies class data and a tint -> render name/subject/count -> open button calls onOpen with the class id.
 * State: none; item, tint, and onOpen come from props.
 * Dependencies: dot and next icons, ClassCard.css.
 */
import "./ClassCard.css";

import CircleButton from "@shared/components/CircleButton/CircleButton";
import { ROUTES } from "@shared/constants/constants";
import { Link } from "react-router-dom";

import dot from "@/assets/dot.svg";

export default function ClassCard({ item, tint }) {
  return (
    <Link className={`classes-card classes-card-${tint}`} to={`${ROUTES.CLASSES}/${item.id}`}>
      <div className="class-card-header">
        <div className="class-card-heading">
          <h2 className="class-card-name">{item.section}</h2>
          <p className="class-card-subject">{item.subject}</p>
        </div>
        <img className="class-card-dots" src={dot} alt="" />
      </div>
      <div className="class-card-footer">
        <p className="class-card-count">
          <span className="class-card-number">{item.studentCount}</span>
          {/* Pluralize the label based on the exact student count. */}
          <span className="class-card-label">
            {item.studentCount === 1 ? "student" : "students"}
          </span>
        </p>
        <CircleButton />
      </div>
    </Link>
  );
}
