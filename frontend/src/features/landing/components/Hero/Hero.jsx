import "./Hero.css";

import highlight from "../../../../assets/highlight.svg";
import Button from "../../../../components/Button/Button";
import { ROUTES } from "../../../../lib/constants";
import arrow from "../../assets/arrow.svg";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-text">
        <h1 className="hero-text-headline">
          <span className="hero-text-headline-line">Reading is not</span>
          <span className="hero-text-headline-line">the same as</span>
          <span className="hero-text-headline-line hero-text-headline-line-highlight">
            <img src={highlight} alt="" className="hero-text-headline-line-highlight-image" />
            <span className="hero-text-headline-line-highlight-text">understanding.</span>
          </span>
          <span className="hero-text-headline-note">Fluent, but missing the point?</span>
          <span className="hero-text-headline-arrow">
            <img src={arrow} alt="" />
          </span>
        </h1>

        <p className="hero-text-description">
          Matahum helps teachers check answer sheets, verify scores, and see which comprehension
          skills need more support.
        </p>

        <div className="hero-text-buttons">
          <Button href={ROUTES.LOGIN}>Sign in</Button>
          <Button href={ROUTES.REGISTER} variant="secondary">
            Sign up
          </Button>
        </div>
      </div>
    </section>
  );
}
