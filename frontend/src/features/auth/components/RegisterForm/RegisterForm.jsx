/**
 * Feature: Register
 * Purpose: Creates a teacher account and signs the new user straight into the classes area.
 * Flow: submit form -> clear error -> check password confirmation -> split full name into first/last -> POST /api/auth/register -> store token -> navigate to classes; on failure show the API message.
 * State: error holds the message rendered inside AuthCard; field values are read from the form elements.
 * Dependencies: React useState, useNavigate, Field, api, ROUTES, AuthCard.
 */
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import Field from "../../../../components/Field/Field";
import { api } from "../../../../lib/api";
import { ROUTES } from "../../../../lib/constants";
import AuthCard from "../AuthCard/AuthCard";

export default function RegisterForm() {
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    // Take over submission so validation and the API call happen in order.
    e.preventDefault();
    setError("");
    const { fullName, email, password, confirmPassword } = e.target.elements;
    // Client-side confirmation check runs before any network request.
    if (password.value !== confirmPassword.value) return setError("Passwords do not match");
    // First whitespace-separated token becomes the first name; the rest form the last name.
    const [firstName, ...rest] = fullName.value.trim().split(/\s+/);
    try {
      const { token } = await api("/api/auth/register", {
        method: "POST",
        body: {
          firstName,
          // The API requires a last name, so a single-word name falls back to "-".
          lastName: rest.join(" ") || "-",
          email: email.value,
          password: password.value,
        },
      });
      // Storing the token immediately signs the new account in.
      localStorage.setItem("token", token);
      navigate(ROUTES.CLASSES);
    } catch (err) {
      // Show backend validation or duplicate-email errors in the card.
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
      {/* Full name is collected once and split by the submit handler. */}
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
      {/* minLength lets the browser enforce the 8-character minimum before submit. */}
      <Field
        id="password"
        label="Password"
        type="password"
        autoComplete="new-password"
        placeholder="Create a password"
        minLength={8}
      />
      {/* confirmPassword is only compared in handleSubmit and is not sent to the API. */}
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
