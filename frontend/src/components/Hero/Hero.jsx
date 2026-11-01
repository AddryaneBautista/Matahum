import highlight from "../../assets/highlight.svg";
import noteArrow from "../../assets/hero-arrow.svg";
import teacherCheckmark from "../../assets/hero-check.svg";
import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero__text">
        <h1 className="hero__headline">
          <span className="hero__line">Reading is not</span>
          <span className="hero__line">the same as</span>
          <span className="hero__line hero__line--highlight">
            <img src={highlight} alt="" className="hero__highlight" />
            <span className="hero__highlight-text">understanding.</span>
          </span>

          <span className="hero__note">Fluent, but missing the point?</span>
          <span className="hero__note-arrow" aria-hidden="true">
            <img src={noteArrow} alt="" />
          </span>
        </h1>

        <p className="hero__description">
          Matahum helps teachers check answer sheets, verify scores, and see
          which comprehension skills need more support.
        </p>

        <div className="hero__buttons">
          <a href="/teacher/sign-in" className="btn btn--primary">
            Teacher sign in
          </a>
          <a href="#how-it-works" className="btn btn--secondary">
            See how it works
          </a>
        </div>
      </div>

      <div className="hero__stack" aria-hidden="true">
        <div className="hero__back-sheet" />

        <div className="worksheet">
          <div className="worksheet__header">
            <span className="worksheet__eyebrow">Alyana R. · Quiz 3</span>
            <span className="worksheet__chip">Formative</span>
          </div>

          <p className="worksheet__text">
            The river rose slowly, and by morning the
          </p>
          <p className="worksheet__passage">
            <span className="worksheet__mark">village had learned to listen to it.</span>
          </p>
          <p className="worksheet__question">
            Q2. Why did the villagers listen to the river?
          </p>
          <p className="worksheet__answer">
            Because they were afraid it would flood again.
          </p>
          <p className="worksheet__comment">
            Good inference. Point to the line that shows it.
          </p>

          <div className="worksheet__score-row">
            <span className="worksheet__score">3/4</span>
            <div className="worksheet__stamp-wrap">
              <span className="worksheet__stamp">Verified</span>
            </div>
          </div>

          <span className="worksheet__check">
            <img src={teacherCheckmark} alt="" />
          </span>
        </div>

        <div className="hero__tape" />
      </div>
    </section>
  );
}