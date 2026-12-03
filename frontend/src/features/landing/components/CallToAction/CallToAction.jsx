/**
 * Feature: Landing call to action
 * Purpose: Encourages teachers to sign in or create an account after reading the landing content.
 * Flow: render a dark card with eyebrow, headline, description -> Sign in and Sign up buttons link to their routes.
 * State: none; copy and links are static.
 * Dependencies: Button, ROUTES, CallToAction.css.
 */
import "./CallToAction.css";

import Button from "../../../../components/Button/Button";
import { ROUTES } from "../../../../lib/constants";

export default function CallToAction() {
  return (
    <section className="cta" id="for-teachers" data-reveal>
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
            {/* tone="dark" switches the buttons to the dark-surface palette. */}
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
