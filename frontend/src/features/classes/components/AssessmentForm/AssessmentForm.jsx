// New-assessment form. useState stores controlled title/description/type
// values; submit passes the draft to the parent API handler and clears it only
// when that handler resolves successfully.
import "./AssessmentForm.css";

import Button from "@shared/components/Button/Button";
import Field from "@shared/components/Field/Field";
import Select from "@shared/components/Select/Select";
import { useState } from "react";

const EMPTY_FORM = { title: "", description: "", assessmentType: "FORMATIVE" };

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

      <Select
        id="assessmentType"
        label="Assessment type"
        name="assessmentType"
        value={form.assessmentType}
        onChange={change}
      >
      
        <option value="FORMATIVE">Formative</option>
        <option value="SUMMATIVE">Summative</option>
      </Select>

      <div className="assessment-form-actions">
        <Button type="submit">Create assessment</Button>
      </div>
    </form>
  );
}
