import "../Field/Field.css";

export default function Select({ id, label, children, ...props }) {
  return (
    <div className="field">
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
