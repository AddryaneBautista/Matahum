/**
 * Feature: Shared select field
 * Purpose: Renders a labeled dropdown that matches the text-field styling.
 * Flow: render an optional label -> render the select with caller options as children.
 * State: none; value and change handling are supplied by the parent.
 * Dependencies: Field.css for shared field styles.
 */
import "../Field/Field.css";

export default function Select({ id, label, children, ...props }) {
  return (
    <div className="field">
      {/* Label is optional so the select can be used with an aria-label instead. */}
      {label && (
        <label className="field-label" htmlFor={id}>
          {label}
        </label>
      )}
      <div className="field-control">
        <select className="field-input" id={id} {...props}>
          {children}
        </select>
      </div>
    </div>
  );
}
