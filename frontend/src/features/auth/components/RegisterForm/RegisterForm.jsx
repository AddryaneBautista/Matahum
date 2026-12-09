// Registration form. It validates matching passwords, splits the full name,
// POSTs account fields to /api/auth/register, then navigates or shows an error.
import { api } from "@shared/api/http";
import Field from "@shared/components/Field/Field";
import { ROUTES } from "@shared/constants/constants";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import AuthCard from "../AuthCard/AuthCard";

export default function RegisterForm() {
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const { fullName, email, password, confirmPassword } = e.target.elements;
    if (password.value !== confirmPassword.value) return setError("Passwords do not match");
    const [firstName, ...rest] = fullName.value.trim().split(/\s+/);
    try {
      await api("/api/auth/register", {
        method: "POST",
        body: {
          firstName,
          lastName: rest.join(" ") || "-",
          email: email.value,
          password: password.value,
        },
      });
      navigate(ROUTES.CLASSES);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <AuthCard
      title="Create account"
      submitLabel="Create account"
      error={error}
      footerPrompt="Already have an account?"
      footerLabel="Sign in"
      onFooterClick={() => navigate(ROUTES.LOGIN)}
      onSubmit={handleSubmit}
    >
      <Field
        id="fullName"
        label="Full name"
        autoComplete="name"
        placeholder="Enter your full name"
        required
      />
      <Field
        id="email"
        label="Email"
        type="email"
        autoComplete="email"
        placeholder="name@school.edu"
        required
      />

      <Field
        id="password"
        label="Password"
        type="password"
        autoComplete="new-password"
        placeholder="Create a password"
        minLength={8}
      />

      <Field
        id="confirmPassword"
        label="Confirm password"
        type="password"
        autoComplete="new-password"
        placeholder="Re-enter your password"
        required
      />
    </AuthCard>
  );
}
