// Date-range picker with local calendar/draft state. Users can navigate months,
// choose start/end dates, then apply or clear them through the parent callback.
// Escape closes the dialog; its listener is installed only while open.
import "./DatePicker.css";

import Button from "@shared/components/Button/Button";
import { useEffect, useState } from "react";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function parseIsoDate(value) {
  if (!value) return null;
  const [y, m, d] = value.split("-").map(Number);
  if (!y || !m || !d) return null;
  return new Date(y, m - 1, d);
}

function toIsoDate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function formatShortDate(value) {
  const date = parseIsoDate(value);
  if (!date) return "Choose date";
  return date.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function formatRangeTrigger(startDate, endDate) {
  if (!startDate && !endDate) return "Select date range";
  if (startDate && endDate) return `${formatShortDate(startDate)} – ${formatShortDate(endDate)}`;
  if (startDate) return `From ${formatShortDate(startDate)}`;
  return `Until ${formatShortDate(endDate)}`;
}

function buildCalendarDays(year, month) {
  const firstDay = new Date(year, month, 1);
  const startOffset = firstDay.getDay();
  const startDate = new Date(year, month, 1 - startOffset);
  const days = [];
  for (let i = 0; i < 42; i++) {
    const current = new Date(
      startDate.getFullYear(),
      startDate.getMonth(),
      startDate.getDate() + i,
    );
    days.push({
      date: current,
      iso: toIsoDate(current),
      inMonth: current.getMonth() === month,
    });
  }
  return days;
}

export default function DatePicker({ id, label, startDate, endDate, onChange }) {
  const [open, setOpen] = useState(false);
  const todayIso = toIsoDate(new Date());
  const initialDate = parseIsoDate(startDate) || parseIsoDate(endDate) || new Date();
  const [viewYear, setViewYear] = useState(initialDate.getFullYear());
  const [viewMonth, setViewMonth] = useState(initialDate.getMonth());
  const [draftStart, setDraftStart] = useState(startDate || "");
  const [draftEnd, setDraftEnd] = useState(endDate || "");
  const [activeField, setActiveField] = useState("start");

  const openModal = () => {
    const base = parseIsoDate(startDate) || parseIsoDate(endDate) || new Date();
    setViewYear(base.getFullYear());
    setViewMonth(base.getMonth());
    setDraftStart(startDate || "");
    setDraftEnd(endDate || "");
    setActiveField("start");
    setOpen(true);
  };

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const prevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const nextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const handleDayClick = (item) => {
    const picked = item.iso;
    if (activeField === "start") {
      setDraftStart(picked);
      if (draftEnd && picked > draftEnd) {
        setDraftEnd("");
      }
      setActiveField("end");
    } else {
      if (draftStart && picked < draftStart) {
        setDraftEnd(draftStart);
        setDraftStart(picked);
      } else {
        setDraftEnd(picked);
      }
    }

    if (!item.inMonth) {
      setViewYear(item.date.getFullYear());
      setViewMonth(item.date.getMonth());
    }
  };

  const handleApply = () => {
    onChange({ from: draftStart, to: draftEnd });
    setOpen(false);
  };

  const handleClear = () => {
    setDraftStart("");
    setDraftEnd("");
    setActiveField("start");
    onChange({ from: "", to: "" });
    setOpen(false);
  };

  const days = buildCalendarDays(viewYear, viewMonth);
  const hasValue = !!(startDate || endDate);

  return (
    <div className="field">
      {label && (
        <label className="field-label" htmlFor={id}>
          {label}
        </label>
      )}
      <button
        id={id}
        type="button"
        className={`datepicker-trigger${hasValue ? "" : " datepicker-trigger-empty"}`}
        onClick={openModal}
        aria-haspopup="dialog"
        aria-expanded={open}
      >
        <span>{formatRangeTrigger(startDate, endDate)}</span>
        <span className="datepicker-trigger-icon" aria-hidden="true">
          ▾
        </span>
      </button>

      {open && (
        <div
          className="datepicker-backdrop"
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <div className="datepicker-dialog" role="dialog" aria-modal="true" aria-label={label}>
            <div className="datepicker-header">
              <button
                type="button"
                className="datepicker-nav-btn"
                onClick={prevMonth}
                aria-label="Previous month"
              >
                ‹
              </button>
              <span className="datepicker-month-title">
                {MONTHS[viewMonth]} {viewYear}
              </span>
              <button
                type="button"
                className="datepicker-nav-btn"
                onClick={nextMonth}
                aria-label="Next month"
              >
                ›
              </button>
            </div>

            <div className="datepicker-weekdays">
              {WEEKDAYS.map((day) => (
                <span className="datepicker-weekday" key={day}>
                  {day}
                </span>
              ))}
            </div>

            <div className="datepicker-grid">
              {days.map((item) => {
                const isStart = draftStart === item.iso;
                const isEnd = draftEnd === item.iso;
                const isSelected = isStart || isEnd;
                const isInRange =
                  draftStart && draftEnd && item.iso > draftStart && item.iso < draftEnd;
                const isToday = item.iso === todayIso;

                return (
                  <button
                    key={item.iso}
                    type="button"
                    className={`datepicker-day${item.inMonth ? "" : " datepicker-day-outside"}${
                      isToday ? " datepicker-day-today" : ""
                    }${isInRange ? " datepicker-day-in-range" : ""}${
                      isSelected ? " datepicker-day-selected" : ""
                    }`}
                    onClick={() => handleDayClick(item)}
                  >
                    {item.date.getDate()}
                  </button>
                );
              })}
            </div>

            <div className="datepicker-range-inputs">
              <button
                type="button"
                className={`datepicker-range-box${
                  activeField === "start" ? " datepicker-range-box-active" : ""
                }`}
                onClick={() => setActiveField("start")}
              >
                <span className="datepicker-range-label">Start</span>
                <span
                  className={`datepicker-range-value${
                    draftStart ? "" : " datepicker-range-value-empty"
                  }`}
                >
                  {formatShortDate(draftStart)}
                </span>
              </button>

              <button
                type="button"
                className={`datepicker-range-box${
                  activeField === "end" ? " datepicker-range-box-active" : ""
                }`}
                onClick={() => setActiveField("end")}
              >
                <span className="datepicker-range-label">End</span>
                <span
                  className={`datepicker-range-value${
                    draftEnd ? "" : " datepicker-range-value-empty"
                  }`}
                >
                  {formatShortDate(draftEnd)}
                </span>
              </button>
            </div>

            <div className="datepicker-footer">
              <div className="datepicker-footer-left">
                <button type="button" className="datepicker-clear-btn" onClick={handleClear}>
                  Clear
                </button>
                <span className="datepicker-footer-hint">Choose start and end dates</span>
              </div>
              <div className="datepicker-footer-actions">
                <Button variant="secondary" onClick={() => setOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleApply}>Apply</Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
