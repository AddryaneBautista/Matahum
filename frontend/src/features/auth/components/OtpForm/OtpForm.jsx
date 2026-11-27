/**
 * Feature: OTP verification screen
 * Purpose: Presents a six-digit code entry step after a reset request.
 * Flow: render six single-character inputs -> submit currently only prevents the default form action (no verification request is made).
 * State: none; digit values are uncontrolled and not read by this component.
 * Dependencies: AuthCard, OtpForm.css.
 */
import "./OtpForm.css";

import AuthCard from "../AuthCard/AuthCard";

const DIGIT_COUNT = 6;

export default function OtpForm() {
  // Keeps the page from reloading; verification wiring is not present in this component.
  const handleSubmit = (e) => e.preventDefault();

  return (
    <AuthCard
      title="Enter code"
      description="We sent a 6-digit code to name@school.edu. Enter it below to verify your email."
      submitLabel="Verify"
      footerPrompt="Didn’t get a code?"
      footerLabel="Resend code"
      onSubmit={handleSubmit}
    >
      <div className="otp-form-digits">
        {/* Six one-character boxes; only the first opts into one-time-code autofill. */}
        {Array.from({ length: DIGIT_COUNT }, (_, index) => (
          <input
            key={index}
            className="otp-form-digit"
            inputMode="numeric"
            maxLength={1}
            autoComplete={index === 0 ? "one-time-code" : "off"}
          />
        ))}
      </div>
    </AuthCard>
  );
}
