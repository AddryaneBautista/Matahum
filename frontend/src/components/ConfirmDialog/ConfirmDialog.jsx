/**
 * Feature: Shared confirmation dialog
 * Purpose: Asks the user to confirm a destructive action before it runs.
 * Flow: focus the panel -> trap Tab inside it -> close on Escape or backdrop click -> run onConfirm with a pending state -> show an inline error if it fails -> restore focus on close.
 * State: pending disables the confirm button while the request runs; error shows a failure message.
 * Dependencies: React useEffect/useId/useRef/useState, Button, ConfirmDialog.css.
 */
import "./ConfirmDialog.css";

import { useEffect, useId, useRef, useState } from "react";

import Button from "../Button/Button";

const FOCUSABLE =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function ConfirmDialog({
  title,
  description,
  confirmLabel,
  onCancel,
  onConfirm,
  fallbackSelector,
}) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const panelRef = useRef(null);
  const previousFocusRef = useRef(null);
  const cancelRef = useRef(onCancel);
  const fallbackRef = useRef(fallbackSelector);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    cancelRef.current = onCancel;
    fallbackRef.current = fallbackSelector;
  }, [onCancel, fallbackSelector]);

  useEffect(() => {
    previousFocusRef.current = document.activeElement;
    panelRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        cancelRef.current();
        return;
      }

      if (event.key !== "Tab") return;

      const focusable = Array.from(panelRef.current?.querySelectorAll(FOCUSABLE) ?? []);
      if (!focusable.length) {
        event.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (document.activeElement === panelRef.current) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      } else if (!panelRef.current?.contains(document.activeElement)) {
        event.preventDefault();
        first.focus();
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      const target = previousFocusRef.current;
      if (target?.isConnected) {
        target.focus();
      } else if (fallbackRef.current) {
        document.querySelector(fallbackRef.current)?.focus();
      }
    };
  }, []);

  const confirm = () => {
    setPending(true);
    setError("");
    Promise.resolve()
      .then(onConfirm)
      .then(() => setPending(false))
      .catch((err) => {
        setError(err.message || "Something went wrong. Try again.");
        setPending(false);
      });
  };

  return (
    <div
      className="confirm-dialog-overlay"
      onClick={(event) => {
        if (event.target === event.currentTarget) onCancel();
      }}
    >
      <div
        className="confirm-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        ref={panelRef}
        tabIndex={-1}
      >
        <h2 className="confirm-dialog-title" id={titleId}>
          {title}
        </h2>
        <p className="confirm-dialog-description" id={descriptionId}>
          {description}
        </p>
        {error && <p className="confirm-dialog-error">{error}</p>}
        <div className="confirm-dialog-actions">
          <Button variant="secondary" onClick={onCancel}>
            Cancel
          </Button>
          <Button variant="danger" onClick={confirm} disabled={pending}>
            {pending ? "Deleting…" : confirmLabel}
          </Button>
        </div>
      </div>
    </div>
  );
}
