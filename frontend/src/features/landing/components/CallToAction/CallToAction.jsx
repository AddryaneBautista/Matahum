import Button from "../../../../components/Button/Button";
import { ROUTES } from "../../../../lib/constants";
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
            <Button href={ROUTES.LOGIN} tone="dark">Teacher sign in</Button>
            <Button href="#how-it-works" variant="secondary" tone="dark">See how it works</Button>
          </div>
        </div>

        <div className="cta__score">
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
