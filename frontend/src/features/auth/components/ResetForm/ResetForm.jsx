/**
 * Feature: Reset password request
 * Purpose: Collects the account email and starts the reset flow.
 * Flow: submit email form -> prevent the default submit -> navigate to the OTP screen (no reset API call is made here).
 * State: none; the email input is uncontrolled.
 * Dependencies: useNavigate, Field, ROUTES, AuthCard.
 */
import { useNavigate } from "react-router-dom";

import Field from "../../../../components/Field/Field";
import { ROUTES } from "../../../../lib/constants";
import AuthCard from "../AuthCard/AuthCard";

export default function ResetForm() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Move to the code-entry step; the email value is not currently forwarded.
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
