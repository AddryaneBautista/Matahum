/**
 * Feature: Landing features grid
 * Purpose: Communicates the product's main capabilities as a set of tinted cards.
 * Flow: iterate the static FEATURES list -> render icon, title, description, and decorative dots with the card's assigned tint.
 * State: none; FEATURES is a module-level constant.
 * Dependencies: dot and feature icons, Features.css.
 */
import "./Features.css";

import dot from "../../../../assets/dot.svg";
import iconAnswers from "../../../../assets/icons/answers.svg";
import iconAssessments from "../../../../assets/icons/assessments.svg";
import iconClasses from "../../../../assets/icons/classes.svg";
import iconGaps from "../../../../assets/icons/gaps.svg";
import iconMaterials from "../../../../assets/icons/materials.svg";
import iconScore from "../../../../assets/icons/score.svg";

// Card content and color assignments for the six capability cards.
const FEATURES = [
  {
    id: "classes",
    tint: "butter",
    icon: iconClasses,
    iconClass: "feature-card-icon-16",
    title: "Keep every class organized",
    text: "Create classes, manage students, and keep your classroom records organized in one place.",
  },
  {
    id: "assessments",
    tint: "blue",
    icon: iconAssessments,
    iconClass: "feature-card-icon-16",
    title: "Create class assessments",
    text: "Create assessments for each class to measure student understanding and track learning progress.",
  },
  {
    id: "materials",
    tint: "blush",
    icon: iconMaterials,
    iconClass: "feature-card-icon-16",
    title: "Attach assessment materials",
    text: "Upload reference materials, questions, and answer keys to provide everything needed for accurate assessment.",
  },
  {
    id: "answers",
    tint: "blue",
    icon: iconAnswers,
    iconClass: "feature-card-icon-16",
    title: "Upload student answer sheets",
    text: "Upload each student's completed worksheets, quizzes, or assessment sheets for AI-assisted checking.",
  },
  {
    id: "score",
    tint: "blush",
    icon: iconScore,
    iconClass: "feature-card-icon-16",
    title: "Review and verify every score",
    text: "Let AI check student answers against your answer key. Review suggested scores, make adjustments, and approve results with confidence.",
  },
  {
    id: "gaps",
    tint: "butter",
    icon: iconGaps,
    iconClass: "feature-card-icon-16",
    title: "Turn learning gaps into action",
    text: "Identify recurring mistakes, uncover individual comprehension gaps, and discover targeted interventions to support student growth.",
  },
];

export default function Features() {
  return (
    <section className="features" id="features" data-reveal>
      <header className="features-header">
        <p className="features-header-eyebrow">Features</p>
        <h2 className="features-header-title">
          <span>Built to help you</span>
          <span className="features-header-title-highlight">
            <span className="features-header-title-highlight-bg" />
            <span className="features-header-title-highlight-text">catch the gap</span>
          </span>
          <span>early.</span>
        </h2>
      </header>

      <div className="features-grid">
        {/* Tint is appended as a class modifier to pick the card background. */}
        {FEATURES.map((f) => (
          <article key={f.id} className={`features-grid-card features-grid-card-${f.tint}`}>
            <span className={`features-grid-card-icon ${f.iconClass}`}>
              <img src={f.icon} alt="" />
            </span>
            <h3 className="features-grid-card-title">{f.title}</h3>
            <p className="features-grid-card-text">{f.text}</p>
            <img src={dot} alt="" className="features-grid-card-dots" />
          </article>
        ))}
      </div>
    </section>
  );
}
