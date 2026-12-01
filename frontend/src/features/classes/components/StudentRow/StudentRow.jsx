/**
 * Feature: Student performance row
 * Purpose: Shows one student's average score, how many assessments were scored, and an expandable per-assessment breakdown with a delete action.
 * Flow: derive the standing chip -> render the summary row -> expand on toggle to show summary tiles and each assessment's upload/score status -> upload buttons ask the parent to open the file picker -> the Delete student button asks the parent to confirm removal.
 * State: open is controlled by the parent; s, assessments, latest, and handlers come from props.
 * Dependencies: dropdown icon, Button, StudentRow.css.
 */
import "./StudentRow.css";

import { useId, useState } from "react";

import dropdown from "../../../../assets/icons/dropdown.svg";
import Button from "../../../../components/Button/Button";

// Overall averages at or above this value count as passing.
const PASSING_SCORE = 75;

// Null scores display as an em dash instead of a misleading zero.
const percent = (value) => (value == null ? "—" : `${Math.round(value)}%`);

const standing = (overall) => {
  if (overall == null) return { label: "No scores", tone: "outline" };
  if (overall >= PASSING_SCORE) return { label: "Passing", tone: "passing" };
  return { label: "Below passing", tone: "below" };
};

const answerStatus = (answer) => {
  // No answer row means the student has not submitted this assessment.
  if (!answer) return { label: "Not uploaded", tone: "outline" };
  // An answer without a final score has been submitted but not checked yet.
  if (answer.finalScore == null) return { label: "Submitted", tone: "pending" };
  return { label: "Scored", tone: "passing" };
};

function ScoreEditor({ answer, onSave }) {
  const [score, setScore] = useState(answer.finalScore ?? "");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const inputId = useId();

  const submit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError("");
    try {
      const updated = await onSave(
        answer.id,
        answer.teacherFeedback,
        score === "" ? null : Number(score),
      );
      setScore(updated.finalScore ?? "");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form className="overview-score-editor" onSubmit={submit}>
      <label className="overview-score-editor-label" htmlFor={inputId}>
        Score (%)
      </label>
      <input
        className="overview-score-editor-input"
        id={inputId}
        type="number"
        min="0"
        max="100"
        step="0.01"
        value={score}
        onChange={(event) => setScore(event.target.value)}
      />
      <Button type="submit" variant="secondary" disabled={saving}>
        {saving ? "Saving…" : "Save score"}
      </Button>
      {error && <span className="overview-score-editor-error">{error}</span>}
    </form>
  );
}

export default function StudentRow({
  student: s,
  assessments,
  latest,
  open,
  onToggle,
  onUpload,
  onReview,
  onDrop,
}) {
  const chip = standing(s.overall);
  // Quick upload is offered only when a latest assessment exists and the student has no answer for it.
  const canUpload = !!latest && !s.mine.some((a) => a.assessmentId === latest.id);

  return (
    <div className="overview-list-rows-item">
      <div className="overview-list-row">
        <span className="overview-list-row-name">{s.name}</span>
        {/* Below-passing scores get the persimmon accent color. */}
        <span
          className={`overview-list-row-score${chip.tone === "below" ? " overview-accent" : ""}`}
          data-label="Average score"
        >
          {percent(s.overall)}
        </span>
        <span className="overview-list-row-scored" data-label="Assessments scored">
          {s.scoredCount} of {assessments.length}
        </span>
        <span className="overview-list-row-status">
          <span className={`overview-chip overview-chip-${chip.tone}`}>{chip.label}</span>
        </span>
        <span className="overview-list-row-actions">
          {canUpload && (
            <Button variant="secondary" onClick={() => onUpload(s.id, latest.id)}>
              Upload answer
            </Button>
          )}
          {/* aria-expanded reflects the breakdown visibility for assistive tech. */}
          <button
            className="overview-list-row-actions-toggle"
            aria-expanded={open}
            onClick={onToggle}
          >
            <img
              className={`overview-list-row-actions-toggle-icon${
                open ? " overview-list-row-actions-toggle-icon-open" : ""
              }`}
              src={dropdown}
              alt=""
            />
          </button>
        </span>
      </div>

      {open && (
        <div className="overview-breakdown">
          <p className="overview-breakdown-title">{s.name} · Performance breakdown</p>
          <div className="overview-breakdown-tiles">
            {/* Summary tiles: overall score, scored count, and uploaded answer count. */}
            {[
              { label: "Overall score", value: percent(s.overall), accent: true },
              { label: "Assessments scored", value: `${s.scoredCount} of ${assessments.length}` },
              {
                label: "Answer sheets uploaded",
                value: `${s.mine.length} of ${assessments.length}`,
              },
            ].map((t) => (
              <div className="overview-breakdown-tiles-item" key={t.label}>
                <p className="overview-breakdown-tiles-item-label">{t.label}</p>
                <p
                  className={`overview-breakdown-tiles-item-value${
                    t.accent && chip.tone === "below" ? " overview-accent" : ""
                  }`}
                >
                  {t.value}
                </p>
              </div>
            ))}
          </div>
          <div className="overview-breakdown-assessments">
            {/* One row per assessment, matching the student's answer by assessmentId. */}
            {assessments.map((a) => {
              const answer = s.mine.find((x) => x.assessmentId === a.id);
              const state = answerStatus(answer);
              return (
                <div className="overview-breakdown-assessments-item" key={a.id}>
                  <span className="overview-breakdown-assessments-item-name">{a.title}</span>
                  <span className="overview-breakdown-assessments-item-score">
                    {/* Only show a percentage once the answer has a final score. */}
                    {percent(answer?.finalScore == null ? null : Number(answer.finalScore))}
                  </span>
                  <span className="overview-breakdown-assessments-item-status">
                    <span className={`overview-chip overview-chip-${state.tone}`}>
                      {state.label}
                    </span>
                  </span>
                  <span className="overview-breakdown-assessments-item-action">
                    {/* Offer upload only while this assessment has no answer yet. */}
                    {!answer && (
                      <Button variant="secondary" onClick={() => onUpload(s.id, a.id)}>
                        Upload answer
                      </Button>
                    )}
                    {answer && <ScoreEditor answer={answer} onSave={onReview} />}
                  </span>
                </div>
              );
            })}
          </div>
          <div className="overview-breakdown-actions">
            <Button variant="danger-outline" onClick={() => onDrop(s)}>
              Delete student
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
