// Static landing-page hero explaining the product and linking visitors to
// sign-in or registration.
import "./Hero.css";

import arrow from "@features/landing/assets/arrow.svg";
import Button from "@shared/components/Button/Button";
import { ROUTES } from "@shared/constants/constants";

import highlight from "@/assets/highlight.svg";

export default function Hero() {
  return (
    <section className="hero" data-reveal>
      <div className="hero-content">
        <h1 className="hero-headline">
          <span className="hero-line">Reading is not</span>
          <span className="hero-line">the same as</span>
          <span className="hero-line hero-line-highlight">
            <img src={highlight} alt="" className="hero-highlight-image" />
            <span className="hero-highlight-text">understanding.</span>
          </span>

          <span className="hero-note">Fluent, but missing the point?</span>
          <span className="hero-arrow">
            <img src={arrow} alt="" />
          </span>
        </h1>

        <p className="hero-description">
          Matahum helps teachers check answer sheets, verify scores, and see which comprehension
          skills need more support.
        </p>

        <div className="hero-actions">
          <Button href={ROUTES.LOGIN}>Sign in</Button>
          <Button href={ROUTES.REGISTER} variant="secondary">
            Sign up
          </Button>
        </div>
      </div>
    </section>
  );
}
