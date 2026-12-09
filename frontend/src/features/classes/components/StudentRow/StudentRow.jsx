// Student row and nested score editor. The row shows overall status and an
// expandable per-assessment breakdown; ScoreEditor keeps score/saving/error
// state locally and delegates PATCH persistence to the parent's onReview.
import "./StudentRow.css";

import Button from "@shared/components/Button/Button";
import { PASSING_SCORE } from "@shared/constants/constants";
import { useId, useState } from "react";

import dropdown from "@/assets/icons/dropdown.svg";

import { formatPercent, groupAssessmentsByType } from "../../utils/assessmentUtils";
import AssessmentTypeBadge from "../AssessmentTypeBadge/AssessmentTypeBadge";

const standing = (overall) => {
  if (overall == null) return { label: "No scores", tone: "outline" };
  if (overall >= PASSING_SCORE) return { label: "Passing", tone: "passing" };
  return { label: "Below passing", tone: "below" };
};

const answerStatus = (answer) => {
  if (!answer) return { label: "No scores", tone: "outline" };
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
    <form className="score-editor" onSubmit={submit}>
      <label className="score-editor-label" htmlFor={inputId}>
        Score (%)
      </label>
      <input
        className="score-editor-input"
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
      {error && <span className="score-editor-error">{error}</span>}
    </form>
  );
}

function AnswerTools({ answer, onSave, onAnalyze }) {
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const runAnalysis = async () => {
    setLoading(true);
    setError("");
    try {
      setAnalysis(await onAnalyze(answer.id));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="answer-tools">
      <div className="answer-tool-controls">
        <ScoreEditor answer={answer} onSave={onSave} />
        <Button variant="secondary" onClick={runAnalysis} disabled={loading}>
          {loading ? "Preparing analysis…" : analysis ? "Refresh analysis" : "Analyze answer"}
        </Button>
      </div>
      {error && (
        <p className="answer-analysis-error" role="alert">
          {error}
        </p>
      )}
      {analysis && (
        <section className="answer-analysis-result" aria-live="polite">
          <div className="answer-analysis-heading">
            <h4>Answer analysis</h4>
            <span className="answer-analysis-status">{analysis.status}</span>
          </div>
          <p>{analysis.message}</p>
          {analysis.summary && <p>{analysis.summary}</p>}
          {!!analysis.strengths?.length && (
            <div>
              <strong>Strengths</strong>
              <ul>
                {analysis.strengths.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          )}
          {!!analysis.improvementAreas?.length && (
            <div>
              <strong>Areas to improve</strong>
              <ul>
                {analysis.improvementAreas.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}
    </div>
  );
}

export default function StudentRow({
  student: s,
  assessments,
  classAverageByAssessment = {},
  groupByType = false,
  latest,
  open,
  onToggle,
  onUpload,
  onReview,
  onAnalyze,
  onDrop,
}) {
  const [collapsedGroups, setCollapsedGroups] = useState({});
  const chip = standing(s.overall);
  const canUpload = !!latest && !s.mine.some((a) => a.assessmentId === latest.id);

  const toggleGroup = (key) => setCollapsedGroups((prev) => ({ ...prev, [key]: !prev[key] }));

  const renderAssessmentRow = (a) => {
    const answer = s.mine.find((x) => x.assessmentId === a.id);
    const state = answerStatus(answer);
    const classAvg = classAverageByAssessment[a.id];

    return (
      <div className="assessment-answer" key={a.id}>
        <div className="assessment-row">
          <div className="assessment-info">
            <span className="assessment-name">{a.title}</span>
            <div className="assessment-meta">
              <AssessmentTypeBadge type={a.assessmentType} />
              <span className="assessment-class-avg">
                Class avg: {formatPercent(classAvg, "Not yet scored")}
              </span>
            </div>
          </div>
          <span className="assessment-score">
            {answer?.finalScore == null
              ? "Not yet scored"
              : formatPercent(Number(answer.finalScore))}
          </span>
          <span className="assessment-status">
            <span className={`status-chip status-chip-${state.tone}`}>{state.label}</span>
          </span>
          <span className="assessment-action">
            {!answer && (
              <Button variant="secondary" onClick={() => onUpload(s.id, a.id)}>
                Upload answer
              </Button>
            )}
            {answer && <AnswerTools answer={answer} onSave={onReview} onAnalyze={onAnalyze} />}
          </span>
        </div>
      </div>
    );
  };

  const groups = groupByType ? groupAssessmentsByType(assessments) : null;

  return (
    <div className="student-row">
      <div className="student-summary">
        <span className="student-name">{s.name}</span>

        <span
          className={`student-score${chip.tone === "below" ? " score-accent" : ""}`}
          data-label="Average score"
        >
          {formatPercent(s.overall)}
        </span>
        <span className="student-assessment-count" data-label="Assessments scored">
          {s.scoredCount} of {assessments.length}
        </span>
        <span className="student-status">
          <span className={`status-chip status-chip-${chip.tone}`}>{chip.label}</span>
        </span>
        <span className="student-actions">
          {canUpload && (
            <Button variant="secondary" onClick={() => onUpload(s.id, latest.id)}>
              Upload answer
            </Button>
          )}

          <button className="row-toggle" aria-expanded={open} onClick={onToggle}>
            <img
              className={`row-toggle-icon${open ? " row-toggle-icon-open" : ""}`}
              src={dropdown}
              alt=""
            />
          </button>
        </span>
      </div>

      {open && (
        <div className="student-breakdown">
          <p className="breakdown-title">{s.name} · Performance breakdown</p>
          <div className="breakdown-tiles">
            {[
              { label: "Overall score", value: formatPercent(s.overall), accent: true },
              {
                label: "Formative avg",
                value: formatPercent(s.formativeAvg, "Not yet scored"),
              },
              {
                label: "Summative avg",
                value: formatPercent(s.summativeAvg, "Not yet scored"),
              },
              { label: "Assessments scored", value: `${s.scoredCount} of ${assessments.length}` },
              {
                label: "Answer sheets uploaded",
                value: `${s.mine.length} of ${assessments.length}`,
              },
            ].map((t) => (
              <div className="breakdown-tile" key={t.label}>
                <p className="breakdown-tile-label">{t.label}</p>
                <p
                  className={`breakdown-tile-value${
                    t.accent && chip.tone === "below" ? " score-accent" : ""
                  }`}
                >
                  {t.value}
                </p>
              </div>
            ))}
          </div>

          {assessments.length === 0 ? (
            <p className="breakdown-empty">No assessments match the current filter.</p>
          ) : groups ? (
            <div className="breakdown-groups">
              {groups.map((group) => {
                const isCollapsed = !!collapsedGroups[group.key];
                return (
                  <div className="breakdown-group" key={group.key}>
                    <button
                      type="button"
                      className="breakdown-group-toggle"
                      aria-expanded={!isCollapsed}
                      onClick={() => toggleGroup(group.key)}
                    >
                      <span>
                        {group.label} ({group.items.length})
                      </span>
                      <span>{isCollapsed ? "Show" : "Hide"}</span>
                    </button>
                    {!isCollapsed && (
                      <div className="breakdown-assessments">
                        {group.items.map(renderAssessmentRow)}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="breakdown-assessments">{assessments.map(renderAssessmentRow)}</div>
          )}

          <div className="breakdown-actions">
            <Button variant="danger-outline" onClick={() => onDrop(s)}>
              Delete student
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
