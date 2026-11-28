/**
 * Feature: Shared form field
 * Purpose: Renders a labeled input and adds a Show/Hide control for password fields.
 * Flow: render label and input -> if the type is password, toggle the input between password and text on button click.
 * State: visible controls whether the password characters are masked.
 * Dependencies: React useState, Field.css.
 */
import "./Field.css";

import { useState } from "react";

export default function Field({ id, label, type = "text", ...props }) {
  // Only meaningful for password inputs; starts masked.
  const [visible, setVisible] = useState(false);
  const isPassword = type === "password";

  return (
    <div className="field">
      <label className="field-label" htmlFor={id}>
        {label}
      </label>
      <div className="field-control">
        {/* Swapping to text reveals the password without changing the caller's props. */}
        <input
          className="field-input"
          id={id}
          type={isPassword && visible ? "text" : type}
          {...props}
        />
        {isPassword && (
          // type="button" keeps this toggle from submitting the surrounding form.
          <button className="field-toggle" type="button" onClick={() => setVisible(!visible)}>
            {visible ? "Hide" : "Show"}
          </button>
        )}
      </div>
    </div>
  );
}
