/**
 * Feature: Landing hero
 * Purpose: Introduces the product message and gives visitors the primary sign-in and sign-up actions.
 * Flow: render headline with highlight/annotation -> description -> two CTA buttons linking to login and register.
 * State: none; content and links are static.
 * Dependencies: highlight and arrow assets, Button, ROUTES, Hero.css.
 */
import "./Hero.css";

import arrow from "@features/landing/assets/arrow.svg";
import Button from "@shared/components/Button/Button";
import { ROUTES } from "@shared/constants/constants";

import highlight from "@/assets/highlight.svg";

export default function Hero() {
  return (
    <section className="hero" data-reveal>
      <div className="hero-text">
        <h1 className="hero-text-headline">
          <span className="hero-text-headline-line">Reading is not</span>
          <span className="hero-text-headline-line">the same as</span>
          <span className="hero-text-headline-line hero-text-headline-line-highlight">
            <img src={highlight} alt="" className="hero-text-headline-line-highlight-image" />
            <span className="hero-text-headline-line-highlight-text">understanding.</span>
          </span>
          {/* Note and arrow are hidden until the widest breakpoint (see Hero.css). */}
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
          {/* Internal paths are handled by the shared Button as router links. */}
          <Button href={ROUTES.LOGIN}>Sign in</Button>
          <Button href={ROUTES.REGISTER} variant="secondary">
            Sign up
          </Button>
        </div>
      </div>
    </section>
  );
}
