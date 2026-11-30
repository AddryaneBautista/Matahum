/**
 * Feature: Class card
 * Purpose: Displays one class section, its subject, and student count, with a shortcut into the class dashboard.
 * Flow: parent supplies class data and a tint -> render name/subject/count -> open button calls onOpen with the class id.
 * State: none; item, tint, and onOpen come from props.
 * Dependencies: dot and next icons, ClassCard.css.
 */
import "./ClassCard.css";

import { Link } from "react-router-dom";

import dot from "../../../../assets/dot.svg";
import CircleButton from "../../../../components/CircleButton/CircleButton";
import { ROUTES } from "../../../../lib/constants";

export default function ClassCard({ item, tint }) {
  return (
    <Link className={`classes-card classes-card-${tint}`} to={`${ROUTES.CLASSES}/${item.id}`}>
      <div className="classes-card-header">
        <div className="classes-card-header-titles">
          <h2 className="classes-card-header-name">{item.section}</h2>
          <p className="classes-card-header-subject">{item.subject}</p>
        </div>
        <img className="classes-card-header-dots" src={dot} alt="" />
      </div>
      <div className="classes-card-footer">
        <p className="classes-card-footer-count">
          <span className="classes-card-footer-number">{item.studentCount}</span>
          {/* Pluralize the label based on the exact student count. */}
          <span className="classes-card-footer-label">
            {item.studentCount === 1 ? "student" : "students"}
          </span>
        </p>
        <CircleButton />
      </div>
    </Link>
  );
}
