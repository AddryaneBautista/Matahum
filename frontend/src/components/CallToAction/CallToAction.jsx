import "./CallToAction.css";

export default function CallToAction() {
  return (
    <section className="cta" id="for-teachers">
      <div className="cta__card">
        <div className="cta__text">
          <p className="cta__eyebrow">For teachers</p>

          <h2 className="cta__headline">
            <span className="cta__headline-line">Ready to see who</span>
            <span className="cta__headline-line cta__headline-line--accent">
              needs support?
            </span>
          </h2>

          <p className="cta__description">
            Sign in, upload your first answer sheets, and find comprehension
            gaps while there’s still time to help.
          </p>

          <div className="cta__buttons">
            <a href="/teacher/sign-in" className="cta-btn cta-btn--primary">
              Teacher sign in
            </a>
            <a href="#how-it-works" className="cta-btn cta-btn--secondary">
              See how it works
            </a>
          </div>
        </div>

        <div className="cta__score" aria-hidden="true">
          <p className="cta__score-label">Alyana R. · Quiz 3</p>
          <p className="cta__score-value">3/4</p>
          <div className="cta__stamp-wrap">
            <span className="cta__stamp">Verified</span>
          </div>
          <p className="cta__score-note">Fluent, but missing the point?</p>
        </div>
      </div>
    </section>
  );
}