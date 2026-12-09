// Student name form. The parent supplies onAdd for persistence; this component
// trims an empty middle name to null and closes only after a successful add.
import "./AddStudent.css";

import Button from "@shared/components/Button/Button";
import Field from "@shared/components/Field/Field";
import { useState } from "react";

const EMPTY_FORM = { firstName: "", middleName: "", lastName: "" };

export default function AddStudent({ onAdd, onCancel }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    onAdd({ ...form, middleName: form.middleName.trim() || null }).then((ok) => ok && onCancel());
  };

  return (
    <form className="add-student" onSubmit={submit}>
      <div className="add-student-fields">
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
