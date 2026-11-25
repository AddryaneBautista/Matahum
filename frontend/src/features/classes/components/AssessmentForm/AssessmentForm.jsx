import "./AssessmentForm.css";

import { useState } from "react";

import Button from "../../../../components/Button/Button";
import Field from "../../../../components/Field/Field";

const EMPTY_FORM = { title: "", description: "" };

export default function AssessmentForm({ onCreate }) {
  const [form, setForm] = useState(EMPTY_FORM);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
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
