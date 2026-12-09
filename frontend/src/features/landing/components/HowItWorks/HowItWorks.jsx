// Static three-step explanation on the landing page. The STEPS array is
// mapped to ordered list items; no state or API request is involved.
import "./HowItWorks.css";

import next from "@/assets/icons/next.svg";

const STEPS = [
  {
    number: "01",
    title: "Upload the materials",
    text: "Add the student’s answer sheet along with the reference, questions, or answer key for that activity.",
  },
  {
    number: "02",
    title: "Review the analysis",
    text: "Matahum checks the answers and flags comprehension gaps, recurring mistakes, and students who may need support.",
  },
  {
    number: "03",
    title: "Verify and intervene",
    text: "Confirm each score, choose what students can see, and act on suggested learning interventions.",
  },
];

export default function HowItWorks() {
  return (
    <section className="how" id="how-it-works" data-reveal>
      <header className="how-heading">
        <p className="how-eyebrow">How it works</p>
        <h2 className="how-title">
          <span>Three steps from</span>
          <span className="how-highlight">
            <span className="how-highlight-bg" />
            <span className="how-highlight-text">answer sheet</span>
          </span>
          <span>to action.</span>
        </h2>
      </header>

      <ol className="how-step-list">
        {STEPS.map((step, i) => (
          <li key={step.number} className="how-step">
            <div className="how-step-header">
              <span className="step-number">{step.number}</span>
            </div>
            <h3 className="how-step-title">{step.title}</h3>
            <p className="how-step-text">{step.text}</p>

            {i < STEPS.length - 1 && (
              <span className="how-step-arrow">
                <img src={next} alt="" />
              </span>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
