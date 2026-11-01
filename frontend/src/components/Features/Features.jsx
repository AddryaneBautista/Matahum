import iconClasses from "../../assets/icon-book.svg";
import iconUpload from "../../assets/icon-arrowup.svg";
import iconReports from "../../assets/icon-file.svg";
import iconScore from "../../assets/icon-check.svg";
import iconGaps from "../../assets/icon-statistics.svg";
import iconAssessments from "../../assets/icon-printer.svg";
import dotPattern from "../../assets/dot-grid.svg";

import "./Features.css";

const FEATURES = [
  {
    id: "classes",
    tint: "butter",
    icon: iconClasses,
    iconClass: "feature-card__icon--18",
    title: "Organize every class",
    text: "Manage classes and student lists in one place, with each student’s uploads and scores a click away.",
    chip: "Class view",
  },
  {
    id: "upload",
    tint: "blue",
    icon: iconUpload,
    iconClass: "feature-card__icon--16",
    title: "Upload answer sheets",
    text: "Upload completed activities, quizzes, or worksheets straight from each student’s row in the class list.",
    chip: "Teacher upload",
  },
  {
    id: "materials",
    tint: "blush",
    icon: iconReports,
    iconClass: "feature-card__icon--18",
    title: "Link every material",
    text: "Store references, questions, and answer keys, each linked to the right student answers so checks stay accurate.",
    chip: "Linked uploads",
  },
  {
    id: "score",
    tint: "blush",
    icon: iconScore,
    iconClass: "feature-card__icon--18",
    title: "Score and verify",
    text: "AI-assisted checking drafts a score against your key. You review, adjust, and verify every result before it counts.",
    chip: "You stay in control",
  },
  {
    id: "gaps",
    tint: "butter",
    icon: iconGaps,
    iconClass: "feature-card__icon--gaps",
    title: "Spot gaps and act",
    text: "See recurring mistakes and the comprehension skills each student needs, with suggested interventions to try next.",
    chip: "Early insight",
  },
  {
    id: "assessments",
    tint: "blue",
    icon: iconAssessments,
    iconClass: "feature-card__icon--18",
    title: "Formative and summative",
    text: "Run quick checks or full assessments with the same workflow, and compare results across activities.",
    chip: "Flexible assessments",
  },
];

export default function Features() {
  return (
    <section className="features" id="features">
      <header className="features__header">
        <p className="features__eyebrow">Features</p>
        <h2 className="features__title">
          <span>Built to help you</span>
          <span className="features__title-highlight">
            <span className="features__highlight-bg" aria-hidden="true" />
            <span className="features__highlight-text">catch the gap</span>
          </span>
          <span>early.</span>
        </h2>
      </header>

      <div className="features__grid">
        {FEATURES.map((f) => (
          <article key={f.id} className={`feature-card feature-card--${f.tint}`}>
            <span className={`feature-card__icon ${f.iconClass}`} aria-hidden="true">
              <img src={f.icon} alt="" />
            </span>
            <h3 className="feature-card__title">{f.title}</h3>
            <p className="feature-card__text">{f.text}</p>
            <span className="feature-card__chip">{f.chip}</span>
            <img
              src={dotPattern}
              alt=""
              className="feature-card__dots"
            />
          </article>
        ))}
      </div>
    </section>
  );
}