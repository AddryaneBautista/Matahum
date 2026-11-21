import "./OTP.css";
import markIcon from "./assets/mark.svg";
import highlightIcon from "./assets/highlight.svg";

const DIGIT_COUNT = 6;

export default function OTP() {
  return (
    <div className="otp-page">
      <div className="otp-card">
        <div className="otp-logo">
          <img className="otp-logo-mark" src={markIcon} alt="" />
          <p className="otp-logo-text">Matahum</p>
        </div>
        <div className="otp-heading">
          <div className="otp-title">
            <img className="otp-highlight" src={highlightIcon} alt="" />
            <p className="otp-title-text">Enter code</p>
          </div>
          <p className="otp-description">
            We sent a 6-digit code to name@school.edu. Enter it below to verify your email.
          </p>
        </div>
        <form className="otp-form" onSubmit={(event) => event.preventDefault()}>
          <div className="otp-digits">
            {Array.from({ length: DIGIT_COUNT }, (_, index) => (
              <input
                key={index}
                className="otp-digit"
                inputMode="numeric"
                maxLength={1}
                aria-label={`Digit ${index + 1}`}
                autoComplete={index === 0 ? "one-time-code" : "off"}
              />
            ))}
          </div>
          <button className="otp-button" type="submit">
            Verify
          </button>
        </form>
        <p className="otp-resend">
          <span>Didn’t get a code?</span>
          <button className="otp-resend-button" type="button">
            Resend code
          </button>
        </p>
      </div>
    </div>
  );
}