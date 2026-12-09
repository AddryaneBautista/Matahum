// Add-class tile/form. Local state controls whether the form is open and stores
// its section/subject values; submission delegates creation to the parent and
// clears the draft only when that callback reports success.
import "./AddClass.css";

import Field from "@shared/components/Field/Field";
import { useState } from "react";

import plus from "@/assets/icons/plus.svg";

const EMPTY_FORM = { section: "", subject: "" };

export default function AddClass({ onAdd }) {
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const cancel = () => {
    setForm(EMPTY_FORM);
    setAdding(false);
  };

  const submit = (e) => {
    e.preventDefault();
    onAdd(form).then((ok) => ok && cancel());
  };

  if (!adding) {
    return (
      <button className="add-class" onClick={() => setAdding(true)}>
        <span className="add-class-icon">
          <img className="add-class-icon-image" src={plus} alt="" />
        </span>
        <span className="add-class-title">Add class</span>
        <span className="add-class-caption">Set up a new section</span>
      </button>
    );
  }

  return (
    <form className="add-class-form" onSubmit={submit}>
      <Field
        id="section"
        label="Section"
        name="section"
        value={form.section}
        maxLength={100}
        required
        onChange={change}
      />
      <Field
        id="subject"
        label="Subject"
        name="subject"
        value={form.subject}
        maxLength={100}
        required
        onChange={change}
      />
      <div className="add-class-actions">
        <button className="add-class-submit" type="submit">
          Add class
        </button>
        <button className="add-class-cancel" type="button" onClick={cancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}
