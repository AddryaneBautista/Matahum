// Static landing-page call to action for teachers, with links to sign-in and
// registration; it does not fetch data or own component state.
import "./CallToAction.css";

import Button from "@shared/components/Button/Button";
import { ROUTES } from "@shared/constants/constants";

export default function CallToAction() {
  return (
    <section className="cta" id="for-teachers" data-reveal>
      <div className="cta-card">
        <div className="cta-content">
          <p className="cta-eyebrow">For teachers</p>

          <h2 className="cta-headline">
            <span className="cta-line">Ready to see who</span>
            <span className="cta-line cta-line-accent">needs support?</span>
          </h2>

          <p className="cta-description">
            Sign in, upload your first answer sheets, and find comprehension gaps while there’s
            still time to help.
          </p>

          <div className="cta-actions">
            <Button href={ROUTES.LOGIN} tone="dark">
              Sign in
            </Button>
            <Button href={ROUTES.REGISTER} variant="secondary" tone="dark">
              Sign up
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
