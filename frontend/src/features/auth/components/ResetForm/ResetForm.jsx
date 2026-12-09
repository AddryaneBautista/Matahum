// Reset-password screen. The current submit handler only navigates to /otp;
// this file does not send an email or call a password-reset API.
import Field from "@shared/components/Field/Field";
import { ROUTES } from "@shared/constants/constants";
import { useNavigate } from "react-router-dom";

import AuthCard from "../AuthCard/AuthCard";

export default function ResetForm() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate(ROUTES.OTP);
  };

  return (
    <AuthCard
      title="Reset password"
      description="Enter the email you signed up with and we'll send you a link to reset your password."
      submitLabel="Send reset link"
      footerPrompt="Remembered your password?"
      footerLabel="Sign in"
      onFooterClick={() => navigate(ROUTES.LOGIN)}
      onSubmit={handleSubmit}
    >
      <Field id="email" label="Email" type="email" placeholder="name@school.edu" />
    </AuthCard>
  );
}
