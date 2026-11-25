import "./CallToAction.css";

import Button from "../../../../components/Button/Button";
import { ROUTES } from "../../../../lib/constants";

export default function CallToAction() {
  return (
    <section className="cta">
      <div className="cta-card">
        <div className="cta-card-text">
          <p className="cta-card-text-eyebrow">For teachers</p>

          <h2 className="cta-card-text-headline">
            <span className="cta-card-text-headline-line">Ready to see who</span>
            <span className="cta-card-text-headline-line cta-card-text-headline-line-accent">
              needs support?
            </span>
          </h2>

          <p className="cta-card-text-description">
            Sign in, upload your first answer sheets, and find comprehension gaps while there’s
            still time to help.
          </p>

          <div className="cta-card-text-buttons">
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
