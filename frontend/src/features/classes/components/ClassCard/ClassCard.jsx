// Classroom summary card. It displays the class's section, subject, and
// student count; clicking it navigates to the route containing classCode.
import "./ClassCard.css";

import CircleButton from "@shared/components/CircleButton/CircleButton";
import { ROUTES } from "@shared/constants/constants";
import { Link } from "react-router-dom";

import dot from "@/assets/dot.svg";

export default function ClassCard({ item, tint }) {
  return (
    <Link
      className={`classes-card classes-card-${tint}`}
      to={`${ROUTES.CLASSES}/${item.classCode}`}
    >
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

          <span className="class-card-label">
            {item.studentCount === 1 ? "student" : "students"}
          </span>
        </p>
        <CircleButton />
      </div>
    </Link>
  );
}
