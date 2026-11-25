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
          <span className="classes-card-footer-label">
            {item.studentCount === 1 ? "student" : "students"}
          </span>
        </p>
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
