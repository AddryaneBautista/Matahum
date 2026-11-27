/**
 * Feature: Create assessment
 * Purpose: Lets a teacher add a new assessment to the selected class from the Uploads tab.
 * Flow: edit title/description -> submit calls the parent's onCreate -> on success clear the form for the next entry.
 * State: form holds the title and description inputs.
 * Dependencies: React useState, Button, Field, AssessmentForm.css.
 */
import "./AssessmentForm.css";

import { useState } from "react";

import Button from "../../../../components/Button/Button";
import Field from "../../../../components/Field/Field";

const EMPTY_FORM = { title: "", description: "" };

export default function AssessmentForm({ onCreate }) {
  const [form, setForm] = useState(EMPTY_FORM);

  // Shared change handler keyed by each input's name.
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    // Keep the typed values if creation fails; reset only when onCreate resolves true.
    onCreate(form).then((ok) => ok && setForm(EMPTY_FORM));
  };

  return (
    <form className="assessment-form" onSubmit={submit}>
      <h3 className="assessment-form-title">New assessment</h3>
      <Field
        id="title"
        label="Title"
        name="title"
        value={form.title}
        maxLength={255}
        required
        onChange={change}
      />
      {/* Description is optional and has no maxLength. */}
      <Field
        id="description"
        label="Description"
        name="description"
        value={form.description}
        onChange={change}
      />
      <div className="assessment-form-actions">
        <Button type="submit">Create assessment</Button>
      </div>
    </form>
  );
}
