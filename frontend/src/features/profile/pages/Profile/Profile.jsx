import "./Profile.css";

import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import highlight from "../../../../assets/highlight.svg";
import Button from "../../../../components/Button/Button";
import Field from "../../../../components/Field/Field";
import TopBar from "../../../../components/TopBar/TopBar";
import { api } from "../../../../lib/api";
import { ROUTES } from "../../../../lib/constants";

export default function Profile() {
  const navigate = useNavigate();
  const [form, setForm] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api("/api/auth/me")
      .then((u) =>
        setForm({
          firstName: u.firstName,
          middleName: u.middleName ?? "",
          lastName: u.lastName,
          email: u.email,
        }),
      )
      .catch(() => setError("Couldn't load your profile. Try refreshing."));
  }, []);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    setError("");
    api("/api/auth/me", {
      method: "PUT",
      body: { ...form, middleName: form.middleName.trim() || null },
    })
      .then(({ token }) => {
        localStorage.setItem("token", token);
        navigate(ROUTES.CLASSES);
      })
      .catch((err) => setError(err.message));
  };

  return (
    <div className="profile-page">
      <TopBar />

      <main className="profile-content">
        <Link className="profile-back" to={ROUTES.CLASSES}>
          ← All classes
        </Link>
        <h1 className="profile-title">
          <img className="profile-title-highlight" src={highlight} alt="" />
          <span className="profile-title-text">Profile</span>
        </h1>

        {error && <p className="profile-status">{error}</p>}

        {form && (
          <form className="profile-form" onSubmit={submit}>
            <div className="profile-form-names">
              <Field
                id="firstName"
                label="First name"
                name="firstName"
                value={form.firstName}
                maxLength={50}
                required
                onChange={change}
              />
              <Field
                id="middleName"
                label="Middle name (optional)"
                name="middleName"
                value={form.middleName}
                maxLength={50}
                onChange={change}
              />
              <Field
                id="lastName"
                label="Last name"
                name="lastName"
                value={form.lastName}
                maxLength={50}
                required
                onChange={change}
              />
            </div>
            <Field
              id="email"
              label="Email"
              type="email"
              name="email"
              autoComplete="email"
              value={form.email}
              required
              onChange={change}
            />
            <div className="profile-form-actions">
              <Button type="submit">Save changes</Button>
              <Button href={ROUTES.CLASSES} variant="secondary">
                Cancel
              </Button>
            </div>
          </form>
        )}
      </main>
    </div>
  );
}
