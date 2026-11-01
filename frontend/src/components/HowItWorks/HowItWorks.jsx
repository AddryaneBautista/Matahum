import arrowRight from "../../assets/icon-arrowright.svg";
import "./HowItWorks.css";

const STEPS = [
  {
    number: "01",
    chip: "You upload",
    tint: "blue",
    title: "Upload the materials",
    text: "Add the student’s answer sheet along with the reference, questions, or answer key for that activity.",
  },
  {
    number: "02",
    chip: "AI drafts",
    tint: "butter",
    title: "Review the analysis",
    text: "Matahum checks the answers and flags comprehension gaps, recurring mistakes, and students who may need support.",
  },
  {
    number: "03",
    chip: "You verify",
    tint: "blush",
    title: "Verify and intervene",
    text: "Confirm each score, choose what students can see, and act on suggested learning interventions.",
  },
];

export default function HowItWorks() {
  return (
    <section className="how" id="how-it-works">
      <header className="how__header">
        <p className="how__eyebrow">How it works</p>
        <h2 className="how__title">
          <span>Three steps from</span>
          <span className="how__title-highlight">
            <span className="how__highlight-bg" aria-hidden="true" />
            <span className="how__highlight-text">answer sheet</span>
          </span>
          <span>to action.</span>
        </h2>
      </header>

      <ol className="how__steps">
        {STEPS.map((step, i) => (
          <li key={step.number} className="step-card">
            <div className="step-card__header">
              <span className="step-card__number">{step.number}</span>
              <span className={`step-card__chip step-card__chip--${step.tint}`}>
                {step.chip}
              </span>
            </div>
            <h3 className="step-card__title">{step.title}</h3>
            <p className="step-card__text">{step.text}</p>

            {i < STEPS.length - 1 && (
              <span className="step-card__arrow" aria-hidden="true">
                <img src={arrowRight} alt="" />
              </span>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}