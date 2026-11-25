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
    e.preventDefault();
    setError("");
    const { email, password } = e.target.elements;
    try {
      const { token } = await api("/api/auth/login", {
        method: "POST",
        body: { email: email.value, password: password.value },
      });
      localStorage.setItem("token", token);
      navigate(ROUTES.CLASSES);
    } catch (err) {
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
      <button className="login-form-forgot" type="button" onClick={() => navigate(ROUTES.RESET)}>
        Forgot password?
      </button>
    </AuthCard>
  );
}
