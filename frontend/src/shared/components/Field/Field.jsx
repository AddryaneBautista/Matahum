// Shared labeled input. It forwards native input props and keeps only password
// visibility locally, so toggling Show/Hide rerenders the input type.
import "./Field.css";

import { useState } from "react";

export default function Field({ id, label, type = "text", ...props }) {
  const [visible, setVisible] = useState(false);
  const isPassword = type === "password";

  return (
    <div className="field">
      <label className="field-label" htmlFor={id}>
        {label}
      </label>
      <div className="field-control">
        <input
          className="field-input"
          id={id}
          type={isPassword && visible ? "text" : type}
          {...props}
        />
        {isPassword && (
          <button className="field-toggle" type="button" onClick={() => setVisible(!visible)}>
            {visible ? "Hide" : "Show"}
          </button>
        )}
      </div>
    </div>
  );
}
