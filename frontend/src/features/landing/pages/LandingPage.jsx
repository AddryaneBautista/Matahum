/**
 * Feature: Landing page
 * Purpose: Presents the public marketing page for teachers before they sign in.
 * Flow: render Navbar -> main content sections (Hero, Features, HowItWorks, CallToAction) -> Footer.
 * State: none; all sections are static.
 * Dependencies: CallToAction, Features, Footer, Hero, HowItWorks, Navbar.
 */
import CallToAction from "../components/CallToAction/CallToAction";
import Features from "../components/Features/Features";
import Footer from "../components/Footer/Footer";
import Hero from "../components/Hero/Hero";
import HowItWorks from "../components/HowItWorks/HowItWorks";
import Navbar from "../components/Navbar/Navbar";

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <CallToAction />
      </main>
      <Footer />
    </>
  );
}
