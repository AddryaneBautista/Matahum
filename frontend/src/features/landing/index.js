/**
 * Feature: Landing feature entry
 * Purpose: Exposes the public marketing page to the router.
 * Flow: router imports { LandingPage } -> page composes the navbar, hero, features, steps, CTA, and footer.
 * State: none; the page is static content plus navigation links.
 * Dependencies: pages/LandingPage.
 */
export { default as LandingPage } from "./pages/LandingPage";
