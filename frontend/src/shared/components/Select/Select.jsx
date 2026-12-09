// Shared native select wrapper. It optionally displays a label and forwards
// value/change/other select props from its caller.
import "../Field/Field.css";

import { Children, isValidElement, useEffect, useId, useRef, useState } from "react";

export default function Select({
  id,
  label,
  children,
  value,
  defaultValue,
  onChange,
  name,
  disabled = false,
  required = false,
  "aria-label": ariaLabel,
  ...props
}) {
  const generatedId = useId();
  const controlId = id ?? generatedId;
  const listId = `${controlId}-options`;
  const rootRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const options = Children.toArray(children)
    .filter((child) => isValidElement(child) && child.type === "option")
    .map((option) => ({
      value: option.props.value ?? option.props.children,
      label: option.props.children,
      disabled: !!option.props.disabled,
    }));
  const selectedValue = value ?? defaultValue ?? options[0]?.value ?? "";
  const selectedIndex = options.findIndex((option) => String(option.value) === String(selectedValue));
  const selectedOption = options[selectedIndex];

  useEffect(() => {
    if (!open) return undefined;
    const closeOnOutsideClick = (event) => {
      if (!rootRef.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () => document.removeEventListener("pointerdown", closeOnOutsideClick);
  }, [open]);

  const choose = (option) => {
    if (option.disabled) return;
    onChange?.({ target: { value: option.value, name } });
    setOpen(false);
  };

  const handleKeyDown = (event) => {
    if (disabled) return;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!open) {
        setActiveIndex(selectedIndex < 0 ? 0 : selectedIndex);
        setOpen(true);
        return;
      }
      const step = event.key === "ArrowDown" ? 1 : -1;
      setActiveIndex((current) => {
        let next = current;
        for (let count = 0; count < options.length; count += 1) {
          next = (next + step + options.length) % options.length;
          if (!options[next].disabled) return next;
        }
        return current;
      });
      return;
    }
    if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      setActiveIndex(event.key === "Home" ? 0 : options.length - 1);
      setOpen(true);
      return;
    }
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (open) choose(options[activeIndex]);
      else setOpen(true);
      return;
    }
    if (event.key === "Escape") setOpen(false);
  };

  return (
    <div className="field" ref={rootRef}>
      {label && (
        <label className="field-label" htmlFor={controlId}>
          {label}
        </label>
      )}
      <div className={`field-control field-control-select${open ? " field-control-select-open" : ""}`}>
        <select
          className="select-native"
          id={`${controlId}-native`}
          name={name}
          value={selectedValue}
          required={required}
          disabled={disabled}
          tabIndex={-1}
          aria-hidden="true"
          onChange={onChange}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value} disabled={option.disabled}>
              {option.label}
            </option>
          ))}
        </select>
        <button
          {...props}
          type="button"
          id={controlId}
          className="field-input select-trigger"
          role="combobox"
          aria-label={ariaLabel}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={listId}
          aria-activedescendant={open ? `${listId}-option-${activeIndex}` : undefined}
          disabled={disabled}
          onClick={() => {
            setActiveIndex(selectedIndex < 0 ? 0 : selectedIndex);
            setOpen((current) => !current);
          }}
          onKeyDown={handleKeyDown}
        >
          <span>{selectedOption?.label ?? "Select an option"}</span>
        </button>
        {open && (
          <div className="select-menu" id={listId} role="listbox" aria-label={ariaLabel ?? label}>
            {options.map((option, index) => (
              <button
                type="button"
                className={`select-option${index === selectedIndex ? " select-option-selected" : ""}${index === activeIndex ? " select-option-active" : ""}`}
                id={`${listId}-option-${index}`}
                key={option.value}
                role="option"
                aria-selected={index === selectedIndex}
                disabled={option.disabled}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => choose(option)}
              >
                {option.label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
