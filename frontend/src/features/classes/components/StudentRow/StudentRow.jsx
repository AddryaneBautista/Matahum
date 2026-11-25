import "./StudentRow.css";

import dropdown from "../../../../assets/icons/dropdown.svg";
import Button from "../../../../components/Button/Button";

const PASSING_SCORE = 75;

const percent = (value) => (value == null ? "—" : `${Math.round(value)}%`);

const standing = (overall) => {
  if (overall == null) return { label: "No scores", tone: "outline" };
  if (overall >= PASSING_SCORE) return { label: "Passing", tone: "passing" };
  return { label: "Below passing", tone: "below" };
};

const answerStatus = (answer) => {
  if (!answer) return { label: "Not uploaded", tone: "outline" };
  if (answer.finalScore == null) return { label: "Submitted", tone: "pending" };
  return { label: "Scored", tone: "passing" };
};

export default function StudentRow({ student: s, assessments, latest, open, onToggle, onUpload }) {
  const chip = standing(s.overall);
  const canUpload = !!latest && !s.mine.some((a) => a.assessmentId === latest.id);

  return (
    <div className="overview-list-rows-item">
      <div className="overview-list-row">
        <span className="overview-list-row-name">{s.name}</span>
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
            {assessments.map((a) => {
              const answer = s.mine.find((x) => x.assessmentId === a.id);
              const state = answerStatus(answer);
              return (
                <div className="overview-breakdown-assessments-item" key={a.id}>
                  <span className="overview-breakdown-assessments-item-name">{a.title}</span>
                  <span className="overview-breakdown-assessments-item-score">
                    {percent(answer?.finalScore == null ? null : Number(answer.finalScore))}
                  </span>
                  <span className="overview-breakdown-assessments-item-status">
                    <span className={`overview-chip overview-chip-${state.tone}`}>
                      {state.label}
                    </span>
                  </span>
                  <span className="overview-breakdown-assessments-item-action">
                    {!answer && (
                      <Button variant="secondary" onClick={() => onUpload(s.id, a.id)}>
                        Upload answer
                      </Button>
                    )}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
