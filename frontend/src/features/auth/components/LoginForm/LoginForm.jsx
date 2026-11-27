/**
 * Feature: Login
 * Purpose: Lets an existing teacher sign in and enter the classes area.
 * Flow: submit form -> clear previous error -> POST /api/auth/login with email/password -> store the returned token -> navigate to classes; on failure show the API message.
 * State: error holds the message rendered inside AuthCard; field values are read from the form elements.
 * Dependencies: React useState, useNavigate, Field, api, ROUTES, AuthCard, LoginForm.css.
 */
import "./LoginForm.css";

import { useState } from "react";
import { useNavigate } from "react-router-dom";

import Field from "../../../../components/Field/Field";
import { api } from "../../../../lib/api";
import { ROUTES } from "../../../../lib/constants";
import AuthCard from "../AuthCard/AuthCard";

export default function LoginForm() {
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    // Stop the browser's default form submission so the API call controls navigation.
    e.preventDefault();
    setError("");
    const { email, password } = e.target.elements;
    try {
      const { token } = await api("/api/auth/login", {
        method: "POST",
        body: { email: email.value, password: password.value },
      });
      // Persisting the token is what makes the route guard allow protected pages.
      localStorage.setItem("token", token);
      navigate(ROUTES.CLASSES);
    } catch (err) {
      // Surface the normalized API error inside the card instead of leaving the form silent.
      setError(err.message);
    }
  };

  return (
    <AuthCard
      title="Sign in"
      submitLabel="Sign in"
      error={error}
      footerPrompt="Don't have an account?"
      footerLabel="Create account"
      onFooterClick={() => navigate(ROUTES.REGISTER)}
      onSubmit={handleSubmit}
    >
      {/* required enables native browser validation before handleSubmit runs. */}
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
        autoComplete="current-password"
        placeholder="Enter your password"
        required
      />
      {/* Forgot password is a separate navigation, not a form submit. */}
      <button className="login-form-forgot" type="button" onClick={() => navigate(ROUTES.RESET)}>
        Forgot password?
      </button>
    </AuthCard>
  );
}
