/**
 * Feature: Class card
 * Purpose: Displays one class section, its subject, and student count, with a shortcut into the class dashboard.
 * Flow: parent supplies class data and a tint -> render name/subject/count -> open button calls onOpen with the class id.
 * State: none; item, tint, and onOpen come from props.
 * Dependencies: dot and next icons, ClassCard.css.
 */
import "./ClassCard.css";

import dot from "../../../../assets/dot.svg";
import next from "../../../../assets/icons/next.svg";

export default function ClassCard({ item, tint, onOpen }) {
  return (
    <article className={`classes-card classes-card-${tint}`}>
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
        {/* aria-label keeps the icon-only button meaningful to screen readers. */}
        <button
          className="classes-card-footer-open"
          aria-label={`Open ${item.section}`}
          onClick={() => onOpen(item.id)}
        >
          <img className="classes-card-footer-open-icon" src={next} alt="" />
        </button>
      </div>
    </article>
  );
}
