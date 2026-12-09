// OTP screen: renders six one-character numeric inputs in AuthCard.
// Verification and resend are placeholders; the submit handler only prevents
// the browser's default form submission.
import "./OtpForm.css";

import AuthCard from "../AuthCard/AuthCard";

const DIGIT_COUNT = 6;

export default function OtpForm() {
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
