/**
 * Feature: Add class
 * Purpose: Lets a teacher create a new class section from the classes grid.
 * Flow: show an "Add class" tile -> click to reveal the form -> edit section/subject -> submit calls the parent's onAdd -> the form closes only when the API call resolves truthy.
 * State: adding toggles between tile and form; form stores the section and subject inputs.
 * Dependencies: React useState, Field, plus icon, AddClass.css.
 */
import "./AddClass.css";

import { useState } from "react";

import plus from "../../../../assets/icons/plus.svg";
import Field from "../../../../components/Field/Field";

const EMPTY_FORM = { section: "", subject: "" };

export default function AddClass({ onAdd }) {
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);

  // One handler updates whichever field matches its name attribute.
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const cancel = () => {
    setForm(EMPTY_FORM);
    setAdding(false);
  };

  const submit = (e) => {
    e.preventDefault();
    // onAdd resolves true on success; only then reset and collapse the form.
    onAdd(form).then((ok) => ok && cancel());
  };

  if (!adding) {
    return (
      <button className="classes-add" onClick={() => setAdding(true)}>
        <span className="classes-add-icon">
          <img className="classes-add-icon-image" src={plus} alt="" />
        </span>
        <span className="classes-add-title">Add class</span>
        <span className="classes-add-caption">Set up a new section</span>
      </button>
    );
  }

  return (
    <form className="classes-add-form" onSubmit={submit}>
      {/* required and maxLength rely on native browser validation. */}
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
      <div className="classes-add-form-actions">
        <button className="classes-add-form-submit" type="submit">
          Add class
        </button>
        <button className="classes-add-form-cancel" type="button" onClick={cancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}
