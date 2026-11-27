/**
 * Feature: Add student
 * Purpose: Adds a student to the current class with first, optional middle, and last names.
 * Flow: edit three fields -> submit calls the parent's onAdd -> on success the parent closes the form; a blank middle name is sent as null.
 * State: form holds the three name inputs.
 * Dependencies: React useState, Button, Field, AddStudent.css.
 */
import "./AddStudent.css";

import { useState } from "react";

import Button from "../../../../components/Button/Button";
import Field from "../../../../components/Field/Field";

const EMPTY_FORM = { firstName: "", middleName: "", lastName: "" };

export default function AddStudent({ onAdd, onCancel }) {
  const [form, setForm] = useState(EMPTY_FORM);

  // Shared change handler keyed by each input's name.
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    // Trimmed blank middle names are stored as null so the API does not receive an empty string.
    onAdd({ ...form, middleName: form.middleName.trim() || null }).then((ok) => ok && onCancel());
  };

  return (
    <form className="add-student" onSubmit={submit}>
      <div className="add-student-fields">
        {/* required and maxLength rely on native browser validation. */}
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
      <div className="add-student-actions">
        <Button type="submit">Add student</Button>
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
