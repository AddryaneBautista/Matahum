import Button from "../../../../components/Button/Button";
import { ROUTES } from "../../../../lib/constants";
import highlight from "../../assets/highlight.svg";
import noteArrow from "../../assets/hero-arrow.svg";
import teacherCheckmark from "../../assets/hero-check.svg";
import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-text">
        <h1 className="hero-headline">
          <span className="hero-line">Reading is not</span>
          <span className="hero-line">the same as</span>
          <span className="hero-line hero-line-highlight">
            <img src={highlight} alt="" className="hero-highlight" />
            <span className="hero-highlight-text">understanding.</span>
          </span>

          <span className="hero-note">Fluent, but missing the point?</span>
          <span className="hero-note-arrow">
            <img src={noteArrow} alt="" />
          </span>
        </h1>

        <p className="hero-description">
          Matahum helps teachers check answer sheets, verify scores, and see
          which comprehension skills need more support.
        </p>

        <div className="hero-buttons">
          <Button href={ROUTES.LOGIN}>Teacher sign in</Button>
          <Button href="#how-it-works" variant="secondary">See how it works</Button>
        </div>
      </div>

      <div className="hero-stack">
        <div className="hero-back-sheet" />

        <div className="worksheet">
          <div className="worksheet-header">
            <span className="worksheet-eyebrow">Alyana R. · Quiz 3</span>
            <span className="worksheet-chip">Formative</span>
          </div>

          <p>The river rose slowly, and by morning the</p>
          <p className="worksheet-passage">
            <span className="worksheet-mark">village had learned to listen to it.</span>
          </p>
          <p className="worksheet-question">
            Q2. Why did the villagers listen to the river?
          </p>
          <p className="worksheet-answer">
            Because they were afraid it would flood again.
          </p>
          <p className="worksheet-comment">
            Good inference. Point to the line that shows it.
          </p>

          <div className="worksheet-score-row">
            <span className="worksheet-score">3/4</span>
            <div className="worksheet-stamp-wrap">
              <span className="worksheet-stamp">Verified</span>
            </div>
          </div>

          <span className="worksheet-check">
            <img src={teacherCheckmark} alt="" />
          </span>
        </div>

        <div className="hero-tape" />
      </div>
    </section>
  );
}
