// Teacher profile page. It loads /api/auth/me on mount, stores editable fields,
// PUTs changes to the same endpoint, then returns to the class list on success.
import "./Profile.css";

import { api } from "@shared/api/http";
import Button from "@shared/components/Button/Button";
import CircleButton from "@shared/components/CircleButton/CircleButton";
import Field from "@shared/components/Field/Field";
import TopBar from "@shared/components/TopBar/TopBar";
import { ROUTES } from "@shared/constants/constants";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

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
      .then(() => {
        navigate(ROUTES.CLASSES);
      })
      .catch((err) => setError(err.message));
  };

  return (
    <div className="profile-page">
      <TopBar />

      <main className="profile-layout">
        <Link className="profile-back" to={ROUTES.CLASSES}>
          <CircleButton back />
          <span>Back</span>
        </Link>
        <h1 className="profile-heading">
          <span className="profile-name title-highlight">Profile</span>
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
